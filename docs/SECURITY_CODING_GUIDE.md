# 보안 코딩 지침서 — 대출중개관리시스템

> **목적:** 이 프로젝트(Flask + Jinja2 + PyMySQL + MariaDB)에서 신규 기능을 개발하거나 기존 코드를 수정할 때 반드시 준수해야 하는 보안 규칙이다.  
> **적용 대상:** 모든 `.py` 파일, Jinja2 템플릿(`.html`), 설정 파일, DB 스키마  
> **기준:** OWASP Top 10, 행정안전부 시큐어코딩 가이드, 개인정보보호법

---

## 목차

1. [인증 · 인가](#1-인증--인가)
2. [세션 · 쿠키 보안](#2-세션--쿠키-보안)
3. [SQL 인젝션 방지](#3-sql-인젝션-방지)
4. [XSS 방지](#4-xss-방지)
5. [CSRF 방지](#5-csrf-방지)
6. [파일 업로드 · 다운로드 보안](#6-파일-업로드--다운로드-보안)
7. [개인정보 처리](#7-개인정보-처리)
8. [입력값 검증](#8-입력값-검증)
9. [설정 · 환경변수 관리](#9-설정--환경변수-관리)
10. [에러 처리 · 로그](#10-에러-처리--로그)
11. [HTTP 응답 보안](#11-http-응답-보안)
12. [Rate Limiting](#12-rate-limiting)
13. [경로 · 리다이렉트 보안](#13-경로--리다이렉트-보안)
14. [코드 수정 전 체크리스트](#14-코드-수정-전-체크리스트)

---

## 1. 인증 · 인가

### 규칙 1-1. 모든 보호 대상 라우트에 `@login_required` 적용

새 라우트를 추가할 때 `index`, `login`, `logout`, `health` 를 제외한 **모든 라우트**에 `@login_required`를 붙인다.

```python
# ✅ 올바른 예
@app.route("/new-feature")
@login_required
def new_feature():
    ...

# ❌ 잘못된 예 — 인증 데코레이터 누락
@app.route("/new-feature")
def new_feature():
    ...
```

### 규칙 1-2. 시스템 관리 기능에 역할 검증 추가

`/system/*` 하위 라우트, 관리자 계정 관련 기능, 권한 변경 기능은 반드시 `@role_required`를 함께 적용한다.

```python
# ✅ 올바른 예
@app.route("/system/admins")
@login_required
@role_required("SUPER_ADMIN", "HQ_ADMIN")
def system_admins():
    ...
```

데코레이터 적용 순서: `@app.route` → `@login_required` → `@role_required` 순으로 작성한다.

### 규칙 1-3. 리소스 접근 시 소유자 검증

URL 파라미터로 받은 ID로 DB 조회 시, 반드시 현재 로그인 사용자가 해당 리소스에 접근 권한이 있는지 확인한다.

```python
# ✅ 올바른 예 — 소유자 또는 권한 확인 후 접근
loan = get_loan(loan_application_id)
if loan is None:
    abort(404)
admin = current_admin()
if admin["role_cd"] == "BRANCH" and loan["branch_id"] != admin.get("branch_id"):
    abort(403)

# ❌ 잘못된 예 — ID만으로 바로 반환
loan = get_loan(loan_application_id)
```

### 규칙 1-4. `must_change_pw_yn` 강제 처리

로그인 후 `must_change_pw_yn == 'Y'`인 경우 반드시 비밀번호 변경 페이지로 리다이렉트한다. 변경 전 다른 기능 접근을 차단한다.

---

## 2. 세션 · 쿠키 보안

### 규칙 2-1. 세션 쿠키 보안 속성은 Config에서 관리

`config.py`에 아래 항목이 반드시 설정되어 있어야 한다. 임의로 제거하지 말 것.

```python
SESSION_COOKIE_SECURE = True      # HTTPS 전용
SESSION_COOKIE_HTTPONLY = True    # JavaScript 접근 차단
SESSION_COOKIE_SAMESITE = "Lax"  # CSRF 부분 방어
PERMANENT_SESSION_LIFETIME = timedelta(hours=2)
```

### 규칙 2-2. 세션에 민감정보 저장 금지

세션(`session`)에는 식별에 필요한 최소 정보만 저장한다. 비밀번호, 주민번호, 계좌번호 등 민감정보는 절대 저장하지 않는다.

```python
# ✅ 올바른 예 — 최소 정보만 저장
session["admin"] = {
    "admin_id": admin["admin_id"],
    "admin_name": admin["admin_name"],
    "role_cd": admin["role_cd"],
}

# ❌ 잘못된 예
session["admin"] = admin  # DB에서 조회한 전체 row를 그대로 저장
```

### 규칙 2-3. 로그아웃 시 반드시 `session.clear()` 호출

```python
@app.route("/logout", methods=["POST"])
@login_required
def logout():
    session.clear()
    return safe_redirect(url_for("login"))
```

POST 방식으로만 로그아웃을 처리한다. GET 로그아웃은 CSRF 공격에 악용될 수 있다.

---

## 3. SQL 인젝션 방지

### 규칙 3-1. 모든 SQL은 파라미터 바인딩 사용

PyMySQL의 `%s` 플레이스홀더와 파라미터 튜플을 사용한다. 사용자 입력값을 문자열 포매팅으로 SQL에 직접 삽입하는 것을 금지한다.

```python
# ✅ 올바른 예 — 파라미터 바인딩
cursor.execute(
    "SELECT * FROM admin_user WHERE login_id = %s AND use_yn = 'Y'",
    (login_id,),
)

# ❌ 잘못된 예 — 문자열 포매팅 직접 삽입
cursor.execute(f"SELECT * FROM admin_user WHERE login_id = '{login_id}'")
cursor.execute("SELECT * FROM admin_user WHERE login_id = '" + login_id + "'")
```

### 규칙 3-2. 동적 WHERE 절은 조건 목록 패턴 사용

필터 조건이 가변적인 경우, 아래 패턴을 사용한다. `conditions` 리스트에 조건 문자열을 추가하고 `params` 리스트에 값을 추가한다.

```python
# ✅ 올바른 패턴
conditions = []
params = []

if filters.get("keyword"):
    conditions.append("name LIKE %s")
    params.append(f"%{filters['keyword']}%")

where_sql = ("WHERE " + " AND ".join(conditions)) if conditions else ""
cursor.execute(f"SELECT * FROM table {where_sql}", params)
```

`WHERE` 절의 컬럼명, ORDER BY 절은 사용자 입력으로 동적으로 생성하지 않는다. 허용 값 목록(whitelist)으로만 처리한다.

```python
# ✅ 올바른 예 — ORDER BY 컬럼명 화이트리스트
ALLOWED_ORDER_COLUMNS = {"created_at", "name", "status_cd"}
order_col = request.args.get("order_by", "created_at")
if order_col not in ALLOWED_ORDER_COLUMNS:
    order_col = "created_at"
cursor.execute(f"SELECT * FROM table ORDER BY {order_col} DESC", [])
```

---

## 4. XSS 방지

### 규칙 4-1. Jinja2 자동 이스케이프 유지 — `|safe` 사용 금지

Jinja2는 기본적으로 자동 이스케이프를 적용한다. `|safe` 필터, `Markup()`, `{% autoescape false %}` 사용을 금지한다.

```jinja2
{# ✅ 올바른 예 — 자동 이스케이프 적용됨 #}
{{ user.name }}
{{ product.description }}

{# ❌ 잘못된 예 — XSS 취약 #}
{{ product.memo_html | safe }}
{{ content | safe }}
```

### 규칙 4-2. DB 저장 HTML을 렌더링해야 하는 경우 — `sanitize_html` 필터 사용

관리자가 입력한 HTML을 렌더링해야 하는 경우, 반드시 `sanitize_html` Jinja2 필터를 사용한다.

```jinja2
{# ✅ 올바른 예 — sanitize_html 필터 적용 #}
{{ product.memo_html | sanitize_html }}

{# ❌ 잘못된 예 #}
{{ product.memo_html | safe }}
```

`sanitize_html` 필터는 `app.py`의 `bleach.clean()`으로 구현되며, 허용 태그 외 모든 태그를 제거한다.

### 규칙 4-3. HTML 속성에 데이터 전달 시 이스케이프 확인

HTML `data-*` 속성이나 JavaScript 변수에 서버 데이터를 삽입할 때는 반드시 이스케이프가 적용되는지 확인한다.

```jinja2
{# ✅ 올바른 예 — Jinja2 자동 이스케이프로 속성값 보호 #}
<div data-name="{{ user.name }}">

{# ❌ 잘못된 예 — |safe로 이스케이프 해제 후 속성 삽입 #}
<div data-html="{{ content | safe }}">
```

---

## 5. CSRF 방지

### 규칙 5-1. 모든 POST 폼에 CSRF 토큰 필수

Flask-WTF의 `CSRFProtect`가 전역 적용되어 있으므로, 모든 `<form method="post">` 내부에 CSRF 토큰 hidden 필드를 반드시 포함한다.

```html
<!-- ✅ 올바른 예 -->
<form method="post" action="/system/admins">
  <input type="hidden" name="csrf_token" value="{{ csrf_token() }}">
  ...
</form>

<!-- ❌ 잘못된 예 — CSRF 토큰 없음 -->
<form method="post" action="/system/admins">
  ...
</form>
```

### 규칙 5-2. 상태를 변경하는 요청은 반드시 POST 사용

데이터 생성, 수정, 삭제, 상태 변경은 반드시 POST 메서드를 사용한다. GET 요청으로 상태를 변경하지 않는다.

```python
# ✅ 올바른 예
@app.route("/loans/<int:id>/delete", methods=["POST"])
@login_required
def loan_delete(id): ...

# ❌ 잘못된 예 — GET으로 삭제 처리
@app.route("/loans/<int:id>/delete")
@login_required
def loan_delete(id): ...
```

### 규칙 5-3. AJAX 요청에도 CSRF 토큰 포함

JavaScript에서 fetch/XMLHttpRequest로 POST 요청을 보낼 때도 CSRF 토큰을 헤더에 포함한다.

```javascript
// ✅ 올바른 예
const csrfToken = document.querySelector('meta[name="csrf-token"]').content;
fetch('/api/endpoint', {
    method: 'POST',
    headers: { 'X-CSRFToken': csrfToken },
    body: formData,
});
```

---

## 6. 파일 업로드 · 다운로드 보안

### 규칙 6-1. 파일 업로드 시 확장자 화이트리스트 검증 필수

`attachments.py`의 `ALLOWED_EXTENSIONS` 목록에 없는 파일은 업로드를 거부한다. 확장자 목록을 임의로 확장하지 않는다.

```python
# ✅ 올바른 예 — 업로드 전 확장자 검증
ext = Path(original_file_name).suffix.lower()
if ext not in ALLOWED_EXTENSIONS:
    raise ValueError(f"허용되지 않는 파일 형식입니다: {ext}")
```

새 파일 유형을 허용해야 하는 경우, `ALLOWED_EXTENSIONS`와 `SAFE_MIME_TYPES`에 함께 추가한다.

### 규칙 6-2. MIME 타입은 서버에서 결정

클라이언트가 전송한 `Content-Type`(즉, `uploaded_file.mimetype`)을 신뢰하지 않는다. 서버에서 확장자 기반으로 MIME 타입을 결정한다.

```python
# ✅ 올바른 예
safe_mime = SAFE_MIME_TYPES.get(ext, "application/octet-stream")

# ❌ 잘못된 예 — 클라이언트 값 그대로 사용
mime_type = uploaded_file.mimetype
```

### 규칙 6-3. 파일 저장 경로 외부 노출 금지

`file_path`(서버 절대 경로)를 API 응답이나 템플릿에 직접 노출하지 않는다. 다운로드는 반드시 `file_id` 또는 식별자를 통해 서버가 경로를 조회하여 전송한다.

```python
# ✅ 올바른 예 — file_id로 다운로드
@app.route("/files/<int:file_id>/download")
@login_required
def file_download(file_id):
    attachment = get_attachment(file_id)
    if attachment is None:
        abort(404)
    # 소유자 검증 필수
    verify_ownership(attachment, current_admin())
    return send_file(attachment["file_path"], as_attachment=True,
                     download_name=attachment["original_file_name"],
                     mimetype=attachment["mime_type"])

# ❌ 잘못된 예 — 경로를 파라미터로 직접 받음
@app.route("/files/download")
def file_download():
    path = request.args.get("path")  # Path Traversal 위험
    return send_file(path)
```

### 규칙 6-4. 파일 다운로드 시 소유자 검증

`delete_loan_attachment` 패턴처럼, 파일 다운로드 전에 반드시 요청자가 해당 파일의 소유자(또는 접근 권한자)인지 확인한다.

```python
# ✅ 올바른 예
if attachment["owner_type_cd"] != "LOAN_APPLICATION" or \
   int(attachment["owner_id"]) != loan_application_id:
    abort(403)
```

---

## 7. 개인정보 처리

### 규칙 7-1. 고유식별정보(주민번호)는 암호화 저장

주민등록번호는 **개인정보보호법 제24조의2**에 따라 암호화가 의무다. DB에 평문으로 저장하지 않는다.

```python
# ✅ 올바른 예 — 저장 전 암호화
from crypto import encrypt_pii  # 프로젝트 내 암호화 유틸 사용
data["resident_no"] = encrypt_pii(data["resident_no"])

# ❌ 잘못된 예 — 평문 저장
cursor.execute("INSERT INTO loan_application (resident_no) VALUES (%s)", (resident_no,))
```

### 규칙 7-2. 화면 출력 시 마스킹 적용

주민번호, 휴대폰 번호, 계좌번호는 화면 출력 시 반드시 마스킹 필터를 적용한다.

```jinja2
{# ✅ 올바른 예 #}
{{ loan.resident_no | mask_resident_no }}
{{ loan.mobile_no | mask_phone_no }}
{{ detail.refund_account_no | mask_account_no }}

{# ❌ 잘못된 예 — 마스킹 없이 출력 #}
{{ loan.resident_no }}
```

### 규칙 7-3. 엑셀 · CSV 대량 다운로드에 개인정보 최소화

엑셀 export 기능에 주민번호 전체, 계좌번호 전체를 포함하지 않는다. 포함이 불가피한 경우 마스킹된 값으로 대체한다.

```python
# ✅ 올바른 예 — 마스킹된 값 export
("resident_no_display", "주민번호"),  # mask_resident_no 처리된 값

# ❌ 잘못된 예 — 원본 주민번호 export
("resident_no", "주민번호"),
```

### 규칙 7-4. 로그에 개인정보 기록 금지

`print()`, `logging` 등 모든 로그 출력에 주민번호, 비밀번호, 계좌번호, 토큰 등 민감정보를 포함하지 않는다.

```python
# ✅ 올바른 예
app.logger.info("로그인 성공: admin_id=%s", admin["admin_id"])

# ❌ 잘못된 예
app.logger.debug("로그인 시도: login_id=%s, password=%s", login_id, password)
app.logger.info("대출 등록: resident_no=%s", data["resident_no"])
```

---

## 8. 입력값 검증

### 규칙 8-1. 서버 측 입력값 검증 필수

프론트엔드 검증(HTML required, JavaScript validation)에 의존하지 않는다. 서버에서 반드시 재검증한다.

```python
# ✅ 올바른 예 — 서버 측 필수값 검증
def parse_loan_form():
    applicant_name = request.form.get("applicant_name", "").strip()
    if not applicant_name:
        abort(400, "신청자명은 필수입니다.")
    if len(applicant_name) > 50:
        abort(400, "신청자명은 50자 이내여야 합니다.")
    ...
```

### 규칙 8-2. 정수 파라미터는 형변환 후 사용

URL 경로 파라미터나 쿼리스트링으로 받은 숫자 ID는 `int()` 변환 또는 `require_int_query_arg()`를 사용한다.

```python
# ✅ 올바른 예
@app.route("/loans/detail/<int:loan_application_id>")
def loan_detail(loan_application_id): ...  # Flask가 int 변환

# ✅ 올바른 예 — 쿼리스트링 정수 파라미터
product_id = require_int_query_arg("product_id")  # 숫자 아니면 404

# ❌ 잘못된 예
loan_id = request.args.get("id")  # 문자열 그대로 사용
cursor.execute("SELECT * FROM loan WHERE id = %s", (loan_id,))
```

### 규칙 8-3. URL 파라미터로 허용 코드값 검증

`status_cd`, `role_cd` 등 코드값을 URL 파라미터로 받을 때, 허용 목록과 대조한다.

```python
# ✅ 올바른 예
ALLOWED_STATUS = {"REGISTERED", "SENT", "APPROVED", "REJECTED"}
status_cd = request.form.get("status_cd", "").strip()
if status_cd and status_cd not in ALLOWED_STATUS:
    abort(400, "유효하지 않은 상태값입니다.")
```

---

## 9. 설정 · 환경변수 관리

### 규칙 9-1. 비밀값은 환경변수로만 관리

소스코드에 비밀번호, API 키, SECRET_KEY 등을 하드코딩하지 않는다. 반드시 `.env` 파일 또는 환경변수로 관리한다.

```python
# ✅ 올바른 예
SECRET_KEY = os.environ["SECRET_KEY"]  # 없으면 기동 실패
DB_PASSWORD = os.getenv("DB_PASSWORD")

# ❌ 잘못된 예
SECRET_KEY = "my-secret-key"
DB_PASSWORD = "Loan1234!"
```

### 규칙 9-2. Fallback 기본값에 취약값 사용 금지

`os.getenv("KEY", "default")` 패턴에서 기본값으로 취약한 값을 사용하지 않는다.

```python
# ❌ 잘못된 예 — fallback이 취약값
SECRET_KEY = os.getenv("SECRET_KEY", "dev-secret-key")
DB_USER = os.getenv("DB_USER", "root")
```

### 규칙 9-3. `.env` 파일을 git에 커밋하지 않는다

`.gitignore`에 `.env`, `*.env`, `.env.local`이 등록되어 있음을 확인한다.  
새 `.env` 관련 파일 추가 시 반드시 `.gitignore`에 먼저 등록한다.

### 규칙 9-4. 운영 환경에서 debug 모드 비활성화

운영 배포 시 `FLASK_DEBUG=0`을 설정한다. `app.run(debug=True)`를 코드에 하드코딩하지 않는다.

```python
# ✅ 올바른 예
debug_mode = os.getenv("FLASK_DEBUG", "0") == "1"
app.run(debug=debug_mode)
```

---

## 10. 에러 처리 · 로그

### 규칙 10-1. 사용자에게 내부 오류 정보 노출 금지

예외 발생 시 스택트레이스, SQL 쿼리, 파일 경로 등 내부 정보를 사용자에게 노출하지 않는다.

```python
# ✅ 올바른 예
try:
    result = execute_something()
except Exception as e:
    app.logger.error("처리 중 오류 발생: %s", str(e))
    abort(500)

# ❌ 잘못된 예
except Exception as e:
    return jsonify({"error": str(e)}), 500  # 내부 오류 메시지 노출
```

### 규칙 10-2. `/health` 엔드포인트에 내부 정보 포함 금지

헬스체크 엔드포인트는 `{"status": "ok"}` 이상의 정보를 반환하지 않는다. DB 버전, 서버 경로, 환경 정보를 포함하지 않는다.

```python
# ✅ 올바른 예
@app.route("/health/db")
@login_required
def health_db():
    try:
        check_database_connection()
    except Exception:
        return jsonify({"status": "error"}), 500
    return jsonify({"status": "ok"})
```

### 규칙 10-3. 404와 실제 존재 여부를 구분하지 않는다

권한 없는 리소스에 접근 시 403이 아닌 404로 응답하여 리소스 존재 여부를 노출하지 않는 방식도 고려한다. (정책에 따라 선택)

---

## 11. HTTP 응답 보안

### 규칙 11-1. 보안 헤더는 `after_request`에서 일괄 설정

보안 헤더는 개별 라우트가 아닌 `@app.after_request`에서 전역으로 설정한다. 헤더를 임의로 제거하지 않는다.

```python
# app.py에 이미 설정된 헤더 — 수정/삭제 금지
@app.after_request
def add_security_headers(response):
    response.headers.setdefault("X-Frame-Options", "SAMEORIGIN")
    response.headers.setdefault("X-Content-Type-Options", "nosniff")
    response.headers.setdefault("X-XSS-Protection", "1; mode=block")
    response.headers.setdefault("Referrer-Policy", "strict-origin-when-cross-origin")
    return response
```

### 규칙 11-2. 파일 다운로드 응답에 Content-Type 명시

`send_file()` 호출 시 `mimetype` 파라미터를 반드시 지정한다. 브라우저의 MIME 스니핑을 허용하지 않는다.

```python
# ✅ 올바른 예
return send_file(
    file_path,
    as_attachment=True,
    download_name=attachment["original_file_name"],
    mimetype=attachment["mime_type"],  # 서버에서 결정된 값
)
```

---

## 12. Rate Limiting

### 규칙 12-1. 인증 관련 엔드포인트에 Rate Limit 적용

로그인, 비밀번호 재설정 등 인증 관련 엔드포인트에는 반드시 `@limiter.limit()`을 적용한다.

```python
# ✅ 올바른 예
@app.route("/login", methods=["GET", "POST"])
@limiter.limit("10 per minute; 30 per hour")
def login(): ...
```

### 규칙 12-2. 대량 데이터 조회/다운로드에 Rate Limit 적용

엑셀 export, 대량 조회 API에도 Rate Limit을 적용한다.

```python
@app.route("/loans/export.xlsx")
@login_required
@limiter.limit("10 per hour")
def loans_export(): ...
```

---

## 13. 경로 · 리다이렉트 보안

### 규칙 13-1. 리다이렉트는 반드시 `safe_redirect()` 사용

`redirect()` 직접 사용을 금지한다. 항상 `security.py`의 `safe_redirect()`를 사용한다. `safe_redirect()`는 `ALLOWED_REDIRECT_PREFIXES`에 있는 경로만 허용한다.

```python
# ✅ 올바른 예
return safe_redirect(url_for("loans"))
return safe_redirect(return_url)

# ❌ 잘못된 예 — Open Redirect 위험
return redirect(request.args.get("next"))
return redirect(url)
```

### 규칙 13-2. 새 라우트 추가 시 `ALLOWED_REDIRECT_PREFIXES` 갱신

신규 최상위 경로(`/new-section` 등)를 추가할 때, `security.py`의 `ALLOWED_REDIRECT_PREFIXES` 튜플에 해당 경로를 추가한다.

```python
ALLOWED_REDIRECT_PREFIXES = (
    "/dashboard",
    "/loans",
    "/new-section",  # 새 경로 추가
    ...
)
```

### 규칙 13-3. `return_url`을 사용자 입력으로 받을 때 검증

쿼리스트링으로 `return_url`이나 `next`를 받는 경우, 반드시 `safe_return_url()`로 검증한다.

```python
# ✅ 올바른 예
return_url = safe_return_url(request.args.get("next"), url_for("dashboard"))

# ❌ 잘못된 예
return_url = request.args.get("next", "/dashboard")
return redirect(return_url)
```

---

## 14. 코드 수정 전 체크리스트

새 기능을 추가하거나 기존 코드를 수정할 때, 아래 항목을 확인한다.

### 새 라우트 추가 시

- [ ] `@login_required` 데코레이터가 적용되어 있는가
- [ ] 관리 기능인 경우 `@role_required`가 추가되었는가
- [ ] 리소스 접근 시 소유자 검증 로직이 있는가
- [ ] 상태 변경 요청이 POST 메서드를 사용하는가
- [ ] CSRF 토큰이 대응 폼에 추가되었는가

### DB 쿼리 추가/수정 시

- [ ] 모든 사용자 입력이 `%s` 파라미터 바인딩으로 처리되는가
- [ ] 문자열 포매팅으로 SQL을 조립하는 곳이 없는가
- [ ] 동적 컬럼명/테이블명을 사용하는 경우 화이트리스트 검증이 있는가

### 템플릿 수정 시

- [ ] `|safe` 필터를 사용하는 곳이 없는가
- [ ] 사용자 입력 데이터가 자동 이스케이프 적용 상태로 출력되는가
- [ ] HTML 속성에 데이터를 삽입할 때 이스케이프가 유지되는가
- [ ] 주민번호/전화번호/계좌번호에 마스킹 필터가 적용되었는가

### 파일 업로드 기능 추가 시

- [ ] 확장자 화이트리스트 검증이 있는가
- [ ] MIME 타입을 서버에서 결정하는가
- [ ] 파일 저장 경로가 응답에 노출되지 않는가
- [ ] 다운로드 전 소유자 검증이 있는가

### 설정/환경 변수 수정 시

- [ ] 비밀값이 코드에 하드코딩되어 있지 않은가
- [ ] 새 `.env` 관련 파일이 `.gitignore`에 등록되었는가
- [ ] `SESSION_COOKIE_*` 설정이 제거되지 않았는가

---

## 참고 — 주요 보안 유틸 위치

| 유틸 | 파일 | 설명 |
|------|------|------|
| `@login_required` | `security.py` | 로그인 여부 검사 데코레이터 |
| `@role_required(*roles)` | `security.py` | 역할 검사 데코레이터 |
| `current_admin()` | `security.py` | 현재 로그인 관리자 정보 반환 |
| `filter_branch_scope(filters)` | `security.py` | BRANCH 역할 데이터 범위 제한 |
| `safe_redirect(url)` | `security.py` | 허용 경로만 리다이렉트 |
| `safe_return_url(url, fallback)` | `security.py` | return_url 검증 |
| `mask_resident_no(value)` | `privacy.py` | 주민번호 마스킹 |
| `mask_phone_no(value)` | `privacy.py` | 전화번호 마스킹 |
| `mask_account_no(value)` | `privacy.py` | 계좌번호 마스킹 |
| `sanitize_html(value)` | `app.py` (Jinja 필터) | HTML Sanitize |
| `require_int_query_arg(name)` | `app.py` (내부 함수) | 정수 쿼리 파라미터 검증 |

---

*최초 작성: 2026-05-23*  
*기준: OWASP Top 10 2021, 행정안전부 시큐어코딩 가이드(2021), 개인정보보호법 제24조의2*
