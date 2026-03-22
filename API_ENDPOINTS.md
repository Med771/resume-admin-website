# Справочник REST API (для админки и интеграций)

Базовый URL: `http://<host>:<port>` (по умолчанию порт `8080`).

**Описание всех DTO:** см. [`tmp/DTO_REFERENCE.md`](DTO_REFERENCE.md).

## Общие правила

| Правило | Описание |
|--------|----------|
| **Аутентификация** | JWT в **httpOnly cookie** (`ACCESS_TOKEN`, `REFRESH_TOKEN`). Запросы с фронта: `fetch(..., { credentials: 'include' })`. |
| **CORS** | Должен быть разрешён origin фронта в `application.yaml` (`app.security.cors`). |
| **Роли** | `GUEST`, `USER`, `ADMIN`. Точные права — см. колонку «Доступ» ниже. |
| **Ошибки** | Единый формат через `GlobalExceptionHandler` (часто `code` + сообщение, HTTP-статус по типу ошибки). |
| **Пагинация** | Для `POST …/filter`: в **query** передаётся Spring `Pageable`: `?page=0&size=20` и при необходимости `sort=…` (дефолтная сортировка в коде **не** задаётся — явно указывайте `sort` при необходимости). |
| **Тело фильтров** | Всегда **JSON DTO** в `request body` (см. имя DTO в таблице). |

---

## Auth (`/auth`)

Публичные endpoint’ы (без JWT).

| Метод | Путь | Тело | Ответ | Описание |
|-------|------|------|--------|----------|
| `POST` | `/auth/login` | `LoginRequest` (username, password) | `204 No Content` + Set-Cookie | Вход, выдача access/refresh в cookie |
| `POST` | `/auth/refresh` | — (refresh из cookie) | `204` + Set-Cookie (новый access) | Обновление access-токена |
| `POST` | `/auth/logout` | — | `204` + очистка cookie | Выход |

---

## Main (`/main`)

Публичные (разрешены в Security без авторизации).

| Метод | Путь | Параметры | Ответ | Описание |
|-------|------|-----------|--------|----------|
| `GET` | `/main/status` | — | `204` | Проверка доступности сервиса |
| `GET` | `/main/photo/{image_path}` | path: имя/путь файла | `200` + `bytes`, `Content-Type` | Отдача файла изображения |

---

## Student (`/student`)

| Метод | Путь | Доступ | Тело / параметры | Ответ | Описание |
|-------|------|--------|------------------|-------|----------|
| `GET` | `/student/{id}` | GUEST, USER, ADMIN | `id` — UUID | `StudentDTO` | Карточка студента |
| `POST` | `/student/cardsFilter` | GUEST, USER, ADMIN | Query: `Pageable`; Body: `FilterStudentReq` | `PageResponse<StudentCardDTO>` | Краткие карточки для списков |
| `POST` | `/student/filter` | GUEST, USER, ADMIN | Query: `Pageable`; Body: `FilterStudentReq` | `PageResponse<StudentDTO>` | Полный список с фильтрами |
| `POST` | `/student/photo/{id}` | ADMIN | `multipart/form-data`, part `avatarFile` | `204` | Загрузка/смена фото |
| `POST` | `/student` | ADMIN | `AddStudentReq` | `201` + `StudentDTO` | Создание студента (базовое) |
| `POST` | `/student/extended` | ADMIN | `CreateStudentExtendedReq` | `201` + `StudentDTO` | Создание со связями: portfolio, experiences, institutions, skills |
| `PUT` | `/student/{id}` | ADMIN | `UpdateStudentReq` | `StudentDTO` | Полное обновление |
| `PATCH` | `/student/{id}` | ADMIN | `PatchStudentReq` (только изменяемые поля) | `StudentDTO` | Частичное обновление |
| `DELETE` | `/student/{id}` | ADMIN | — | `204` | Удаление |

**DTO:** `AddStudentReq`, `UpdateStudentReq`, `PatchStudentReq`, `CreateStudentExtendedReq`, `FilterStudentReq`, `StudentDTO`, `StudentCardDTO`, вложенные в extended: `CreateStudentPortfolioReq`, `CreateStudentExperienceReq`, `CreateStudentInstitutionReq`, `CreateStudentSkillReq`.

---

## Request — заявки (`/request`)

| Метод | Путь | Доступ | Тело / параметры | Ответ | Описание |
|-------|------|--------|------------------|-------|----------|
| `GET` | `/request/{id}` | ADMIN | `id` — long | `RequestDTO` | Заявка по ID |
| `POST` | `/request/filter` | ADMIN | Query: `Pageable`; Body: `FilterRequestReq` | `PageResponse<RequestDTO>` | Список с фильтрами |
| `POST` | `/request` | GUEST, USER, ADMIN | `AddRequestReq` | `201` + `RequestDTO` | Создание заявки |
| `DELETE` | `/request/{id}` | ADMIN | — | `204` | Удаление |

---

## Company (`/company`)

| Метод | Путь | Доступ | Тело / параметры | Ответ | Описание |
|-------|------|--------|------------------|-------|----------|
| `GET` | `/company/{id}` | GUEST, USER, ADMIN | long | `CompanyDTO` | Компания по ID |
| `POST` | `/company/filter` | ADMIN | Query: `Pageable`; Body: `FilterCompanyReq` | `PageResponse<CompanyDTO>` | Список с фильтрами |
| `POST` | `/company` | ADMIN | `AddCompanyReq` | `201` + `CompanyDTO` | Создание |
| `PUT` | `/company/{id}` | ADMIN | `UpdateCompanyReq` | `CompanyDTO` | Обновление |
| `DELETE` | `/company/{id}` | ADMIN | — | `204` | Удаление |

---

## Education (`/education`)

| Метод | Путь | Доступ | Тело / параметры | Ответ | Описание |
|-------|------|--------|------------------|-------|----------|
| `GET` | `/education/{id}` | GUEST, USER, ADMIN | long | `EducationDTO` | Запись справочника по ID |
| `POST` | `/education/filter` | ADMIN | Query: `Pageable`; Body: `FilterEducationReq` | `PageResponse<EducationDTO>` | Список с фильтрами |
| `POST` | `/education` | ADMIN | `AddEducationReq` | `201` + `EducationDTO` | Создание |
| `PUT` | `/education/{id}` | ADMIN | `UpdateEducationReq` | `EducationDTO` | Обновление |
| `DELETE` | `/education/{id}` | ADMIN | — | `204` | Удаление |

---

## Experience (`/experience`)

| Метод | Путь | Доступ | Тело / параметры | Ответ | Описание |
|-------|------|--------|------------------|-------|----------|
| `GET` | `/experience/{id}` | GUEST, USER, ADMIN | long | `ExperienceDTO` | Опыт по ID |
| `POST` | `/experience/filter` | GUEST, USER, ADMIN | Query: `Pageable`; Body: `FilterExperienceReq` | `PageResponse<ExperienceDTO>` | Список (при `companyId` в фильтре — только ADMIN, проверка в сервисе) |
| `POST` | `/experience` | ADMIN | `AddExperienceReq` | `201` + `ExperienceDTO` | Создание |
| `PUT` | `/experience/{id}` | ADMIN | `UpdateExperienceReq` | `ExperienceDTO` | Обновление |
| `DELETE` | `/experience/{id}` | ADMIN | — | `204` | Удаление |

---

## Institution (`/institution`)

| Метод | Путь | Доступ | Тело / параметры | Ответ | Описание |
|-------|------|--------|------------------|-------|----------|
| `GET` | `/institution/{id}` | GUEST, USER, ADMIN | long | `InstitutionDTO` | Запись обучения по ID |
| `POST` | `/institution/filter` | GUEST, USER, ADMIN | Query: `Pageable`; Body: `FilterInstitutionReq` | `PageResponse<InstitutionDTO>` | Список (при `educationId` в фильтре — только ADMIN) |
| `POST` | `/institution` | ADMIN | `AddInstitutionReq` | `201` + `InstitutionDTO` | Создание |
| `PUT` | `/institution/{id}` | ADMIN | `UpdateInstitutionReq` | `InstitutionDTO` | Обновление |
| `DELETE` | `/institution/{id}` | ADMIN | — | `204` | Удаление |

---

## Portfolio (`/portfolio`)

| Метод | Путь | Доступ | Тело / параметры | Ответ | Описание |
|-------|------|--------|------------------|-------|----------|
| `GET` | `/portfolio/{id}` | GUEST, USER, ADMIN | long | `PortfolioDTO` | Портфолио по ID |
| `POST` | `/portfolio/filter` | GUEST, USER, ADMIN | Query: `Pageable`; Body: `FilterPortfolioReq` | `PageResponse<PortfolioDTO>` | Список с фильтрами |
| `POST` | `/portfolio` | ADMIN | `AddPortfolioReq` | `201` + `PortfolioDTO` | Создание |
| `PUT` | `/portfolio/{id}` | ADMIN | `AddPortfolioReq` | `PortfolioDTO` | Обновление |
| `DELETE` | `/portfolio/{id}` | ADMIN | — | `204` | Удаление |

---

## Recruiter (`/recruiter`)

| Метод | Путь | Доступ | Тело / параметры | Ответ | Описание |
|-------|------|--------|------------------|-------|----------|
| `GET` | `/recruiter/{id}` | GUEST, USER, ADMIN | UUID | `RecruiterDTO` | Рекрутер по ID |
| `POST` | `/recruiter/filter` | ADMIN | Query: `Pageable`; Body: `FilterRecruiterReq` | `PageResponse<RecruiterDTO>` | Список с фильтрами |
| `PUT` | `/recruiter/{id}` | ADMIN | `UpdateRecruiterReq` | `RecruiterDTO` | Обновление |
| `DELETE` | `/recruiter/{id}` | ADMIN | — | `204` | Удаление |

---

## Skill (`/skill`)

| Метод | Путь | Доступ | Тело / параметры | Ответ | Описание |
|-------|------|--------|------------------|-------|----------|
| `GET` | `/skill/{id}` | GUEST, USER, ADMIN | long | `SkillDTO` | Навык по ID |
| `POST` | `/skill/filter` | ADMIN | Query: `Pageable`; Body: `FilterSkillReq` | `PageResponse<SkillDTO>` | Список с фильтрами |
| `POST` | `/skill` | ADMIN | `AddSkillReq` | `201` + `SkillDTO` | Создание |
| `PUT` | `/skill/{id}` | ADMIN | `UpdateSkillReq` | `SkillDTO` | Обновление |
| `DELETE` | `/skill/{id}` | ADMIN | — | `204` | Удаление |

---

## Speciality (`/speciality`)

| Метод | Путь | Доступ | Тело / параметры | Ответ | Описание |
|-------|------|--------|------------------|-------|----------|
| `GET` | `/speciality/{id}` | GUEST, USER, ADMIN | long | `SpecialityDTO` | Специальность по ID |
| `POST` | `/speciality/filter` | ADMIN | Query: `Pageable`; Body: `FilterSpecialityReq` | `PageResponse<SpecialityDTO>` | Список с фильтрами |
| `POST` | `/speciality` | ADMIN | `AddSpecialityReq` | `201` + `SpecialityDTO` | Создание |
| `PUT` | `/speciality/{id}` | ADMIN | `UpdateSpecialityReq` | `SpecialityDTO` | Обновление |
| `DELETE` | `/speciality/{id}` | ADMIN | — | `204` | Удаление |

---

## User (`/user`)

| Метод | Путь | Доступ | Тело / параметры | Ответ | Описание |
|-------|------|--------|------------------|-------|----------|
| `POST` | `/user/filter` | ADMIN | Query: `Pageable`; Body: `FilterUserReq` | `PageResponse<UserDTO>` | Список пользователей |
| `POST` | `/user` | ADMIN | `AddUserReq` | `201` + `UserDTO` | Создание пользователя |
| `DELETE` | `/user/{id}` | ADMIN | UUID | `204` | Удаление (ограничения по роли в сервисе) |

---

## Sync (`/sync`)

| Метод | Путь | Доступ | Тело / параметры | Ответ | Описание |
|-------|------|--------|------------------|-------|----------|
| `GET` | `/sync/{userId}` | ADMIN | `userId` — string | `SyncDTO` | Состояние синхронизации по внешнему userId |
| `POST` | `/sync/{id}` | ADMIN | UUID path; Body: `SyncUpdateReq` | `204` | Обновление синхронизации |

---

## Telegram (`/telegram`)

Требуется **аутентификация** (любой валидный JWT), отдельной `@PreAuthorize` на методе нет.

| Метод | Путь | Тело | Ответ | Описание |
|-------|------|------|--------|----------|
| `PUT` | `/telegram/{id}` | `UpdateRequestTelegramReq` | `RequestDTO` | Обновление заявки из интеграции Telegram |

---

## Swagger

- UI: `/swagger-ui.html` (или `/swagger-ui/index.html` в зависимости от версии springdoc).
- OpenAPI JSON: `/v3/api-docs`.

Публичный доступ к Swagger настроен в `SecurityConfig` (без JWT).

---

## Пример вызова фильтра с пагинацией

```http
POST /student/filter?page=0&size=20
Content-Type: application/json

{ "findString": null, "course": [], "busyness": [], ... }
```

При необходимости сортировки добавьте, например: `&sort=id,asc` (поле должно существовать у сущности).
