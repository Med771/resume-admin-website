# Справочник DTO проекта (поля и типы)

Типы в таблицах — **Java** (как в коде). В JSON: `UUID` → строка, `LocalDate` → `yyyy-MM-dd`, `LocalDateTime` → ISO-8601, перечисления — строковые имена enum.

**Перечисления:** `CourseEnum`, `BusynessEnum`, `RoleEnum`, `ResultEnum`, `SyncTypeEnum` — см. `ru.ai.sin.models.enums.*`.

---

## Общие

### `PageResponse<T>` (`ru.ai.sin.models`)

| Поле | Тип |
|------|-----|
| `data` | `List<T>` |
| `page` | `int` |
| `size` | `int` |
| `totalElements` | `long` |
| `totalPages` | `int` |

### `ErrorResponse` (`ru.ai.sin.exception.models`)

| Поле | Тип |
|------|-----|
| `code` | `String` |
| `message` | `String` |

---

## Auth (`logic.auth.dto`)

### `LoginRequest`

| Поле | Тип |
|------|-----|
| `username` | `String` |
| `password` | `String` |

### `TokenPair` (внутренний, не HTTP-тело при логине)

| Поле | Тип |
|------|-----|
| `accessToken` | `String` |
| `refreshToken` | `String` |

---

## Student (`logic.student.dto`)

### `AddStudentReq`

| Поле | Тип |
|------|-----|
| `city` | `String` |
| `hhLink` | `String` |
| `birthDate` | `LocalDate` |
| `bio` | `String` |
| `course` | `CourseEnum` |
| `busyness` | `BusynessEnum` |
| `firstName` | `String` |
| `lastName` | `String` |
| `email` | `String` |
| `phoneNumber` | `String` |
| `telegramUsername` | `String` |
| `specialityId` | `long` |
| `skillsIds` | `List<Long>` |

### `UpdateStudentReq`

| Поле | Тип |
|------|-----|
| `city` | `String` |
| `hhLink` | `String` |
| `birthDate` | `LocalDate` |
| `bio` | `String` |
| `course` | `CourseEnum` |
| `busyness` | `BusynessEnum` |
| `firstName` | `String` |
| `lastName` | `String` |
| `email` | `String` |
| `phoneNumber` | `String` |
| `telegramUsername` | `String` |
| `specialityId` | `long` |
| `skillsIds` | `List<Long>` |

### `PatchStudentReq`

| Поле | Тип |
|------|-----|
| `city` | `String` |
| `hhLink` | `String` |
| `birthDate` | `LocalDate` |
| `bio` | `String` |
| `course` | `CourseEnum` |
| `busyness` | `BusynessEnum` |
| `firstName` | `String` |
| `lastName` | `String` |
| `email` | `String` |
| `phoneNumber` | `String` |
| `telegramUsername` | `String` |
| `specialityId` | `Long` |
| `skillsIds` | `List<Long>` |

### `CreateStudentExtendedReq`

| Поле | Тип |
|------|-----|
| `city` | `String` |
| `hhLink` | `String` |
| `birthDate` | `LocalDate` |
| `bio` | `String` |
| `course` | `CourseEnum` |
| `busyness` | `BusynessEnum` |
| `firstName` | `String` |
| `lastName` | `String` |
| `email` | `String` |
| `phoneNumber` | `String` |
| `telegramUsername` | `String` |
| `specialityId` | `long` |
| `skillsIds` | `List<Long>` |
| `skills` | `List<CreateStudentSkillReq>` |
| `portfolio` | `List<CreateStudentPortfolioReq>` |
| `experiences` | `List<CreateStudentExperienceReq>` |
| `institutions` | `List<CreateStudentInstitutionReq>` |

### `CreateStudentPortfolioReq`

| Поле | Тип |
|------|-----|
| `name` | `String` |
| `link` | `String` |
| `additionalInfo` | `String` |

### `CreateStudentExperienceReq`

| Поле | Тип |
|------|-----|
| `companyId` | `Long` |
| `companyName` | `String` |
| `position` | `String` |
| `additionalInfo` | `String` |
| `startDate` | `LocalDate` |
| `endDate` | `LocalDate` |

### `CreateStudentInstitutionReq`

| Поле | Тип |
|------|-----|
| `educationId` | `Long` |
| `institution` | `String` |
| `additionalInfo` | `String` |
| `webUrl` | `String` |
| `startYear` | `int` |
| `endYear` | `int` |

### `CreateStudentSkillReq`

| Поле | Тип |
|------|-----|
| `id` | `Long` |
| `name` | `String` |

### `FilterStudentReq`

| Поле | Тип |
|------|-----|
| `findString` | `String` |
| `course` | `Set<CourseEnum>` |
| `busyness` | `Set<BusynessEnum>` |
| `bornBefore` | `LocalDate` |
| `bornAfter` | `LocalDate` |
| `skillsIds` | `List<Long>` |
| `specialitiesIds` | `List<Long>` |

### `StudentDTO`

| Поле | Тип |
|------|-----|
| `id` | `UUID` |
| `city` | `String` |
| `hhLink` | `String` |
| `birthDate` | `LocalDate` |
| `bio` | `String` |
| `imagePath` | `String` |
| `course` | `CourseEnum` |
| `busyness` | `BusynessEnum` |
| `firstName` | `String` |
| `lastName` | `String` |
| `speciality` | `String` |
| `skills` | `List<SkillDTO>` |

### `StudentCardDTO`

| Поле | Тип |
|------|-----|
| `id` | `UUID` |
| `bio` | `String` |
| `firstName` | `String` |
| `lastName` | `String` |
| `imagePath` | `String` |
| `course` | `CourseEnum` |
| `speciality` | `String` |
| `skills` | `List<SkillDTO>` |

### `StudentRes`

| Поле | Тип |
|------|-----|
| `id` | `UUID` |
| `speciality` | `String` |
| `fullName` | `String` |
| `chatId` | `String` |

---

## Request (`logic.request.dto`)

### `AddRequestReq`

| Поле | Тип |
|------|-----|
| `companyName` | `String` |
| `firstName` | `String` |
| `lastName` | `String` |
| `email` | `String` |
| `phoneNumber` | `String` |
| `telegramUsername` | `String` |
| `studentId` | `UUID` |

### `FilterRequestReq`

| Поле | Тип |
|------|-----|
| `results` | `List<ResultEnum>` |
| `recruiterId` | `UUID` |
| `studentId` | `UUID` |

### `RequestDTO`

| Поле | Тип |
|------|-----|
| `id` | `long` |
| `chatId` | `String` |
| `chatTitle` | `String` |
| `result` | `ResultEnum` |
| `chatUrl` | `String` |
| `createdAt` | `LocalDateTime` |
| `updatedAt` | `LocalDateTime` |
| `studentResponseText` | `String` |
| `hasRecruiterMessage` | `boolean` |
| `hasStudentMessage` | `boolean` |
| `recruiterId` | `UUID` |
| `recruiterTelegramUserId` | `String` |
| `studentId` | `UUID` |
| `studentTelegramUserId` | `String` |

---

## Telegram (`logic.telegram.dto`)

### `UpdateRequestTelegramReq`

| Поле | Тип |
|------|-----|
| `chatId` | `String` |
| `result` | `ResultEnum` |
| `hasRecruiterMessage` | `Boolean` |
| `hasStudentMessage` | `Boolean` |
| `studentResponseText` | `String` |

### `OfferDTO`

| Поле | Тип |
|------|-----|
| `id` | `long` |
| `chatId` | `String` |
| `result` | `ResultEnum` |
| `chatUrl` | `String` |
| `studentRes` | `StudentRes` |
| `recruiterRes` | `RecruiterRes` |

---

## Recruiter (`logic.recruiter.dto`)

### `AddRecruiterReq`

| Поле | Тип |
|------|-----|
| `companyName` | `String` |
| `firstName` | `String` |
| `lastName` | `String` |
| `email` | `String` |
| `phoneNumber` | `String` |
| `telegramUsername` | `String` |

### `RecruiterDTO`

| Поле | Тип |
|------|-----|
| `id` | `UUID` |
| `companyName` | `String` |
| `firstName` | `String` |
| `lastName` | `String` |
| `username` | `String` |
| `email` | `String` |
| `phoneNumber` | `String` |
| `telegramUsername` | `String` |
| `telegramUserId` | `String` |

### `RecruiterRes`

| Поле | Тип |
|------|-----|
| `id` | `UUID` |
| `companyName` | `String` |
| `fullName` | `String` |
| `chatId` | `String` |

### `UpdateRecruiterReq`

| Поле | Тип |
|------|-----|
| `companyName` | `String` |
| `firstName` | `String` |
| `lastName` | `String` |
| `email` | `String` |
| `phoneNumber` | `String` |
| `telegramUsername` | `String` |

### `FilterRecruiterReq`

| Поле | Тип |
|------|-----|
| `name` | `String` |

---

## User (`logic.user.dto`)

### `AddUserReq`

| Поле | Тип |
|------|-----|
| `name` | `String` |
| `username` | `String` |
| `password` | `String` |

### `UserDTO`

| Поле | Тип |
|------|-----|
| `id` | `UUID` |
| `name` | `String` |
| `username` | `String` |
| `role` | `RoleEnum` |

### `FilterUserReq`

| Поле | Тип |
|------|-----|
| `username` | `String` |

---

## Company (`logic.company.dto`)

### `AddCompanyReq`

| Поле | Тип |
|------|-----|
| `name` | `String` |

### `UpdateCompanyReq`

| Поле | Тип |
|------|-----|
| `name` | `String` |

### `CompanyDTO`

| Поле | Тип |
|------|-----|
| `id` | `long` |
| `name` | `String` |
| `experiencesIds` | `List<Long>` |

### `CompanyRes`

| Поле | Тип |
|------|-----|
| `id` | `long` |
| `name` | `String` |

### `FilterCompanyReq`

| Поле | Тип |
|------|-----|
| `name` | `String` |

---

## Education (`logic.education.dto`)

### `AddEducationReq`

| Поле | Тип |
|------|-----|
| `institution` | `String` |
| `additionalInfo` | `String` |
| `webUrl` | `String` |

### `UpdateEducationReq`

| Поле | Тип |
|------|-----|
| `institution` | `String` |
| `additionalInfo` | `String` |
| `webUrl` | `String` |

### `EducationDTO`

| Поле | Тип |
|------|-----|
| `id` | `long` |
| `institution` | `String` |
| `additionalInfo` | `String` |
| `webUrl` | `String` |

### `FilterEducationReq`

| Поле | Тип |
|------|-----|
| `ids` | `Set<Long>` |
| `institution` | `String` |
| `additionalInfo` | `String` |
| `webUrl` | `String` |

---

## Experience (`logic.experience.dto`)

### `AddExperienceReq`

| Поле | Тип |
|------|-----|
| `companyId` | `long` |
| `studentId` | `UUID` |
| `position` | `String` |
| `additionalInfo` | `String` |
| `startDate` | `LocalDate` |
| `endDate` | `LocalDate` |

### `UpdateExperienceReq`

| Поле | Тип |
|------|-----|
| `companyId` | `long` |
| `studentId` | `UUID` |
| `position` | `String` |
| `additionalInfo` | `String` |
| `startDate` | `LocalDate` |
| `endDate` | `LocalDate` |

### `ExperienceDTO`

| Поле | Тип |
|------|-----|
| `companyId` | `long` |
| `studentId` | `UUID` |
| `experience` | `ExperienceRes` |

### `ExperienceRes`

| Поле | Тип |
|------|-----|
| `id` | `long` |
| `position` | `String` |
| `additionalInfo` | `String` |
| `startDate` | `LocalDate` |
| `endDate` | `LocalDate` |

### `FilterExperienceReq`

| Поле | Тип |
|------|-----|
| `studentId` | `UUID` |
| `companyId` | `Long` |

---

## Institution (`logic.institution.dto`)

### `AddInstitutionReq`

| Поле | Тип |
|------|-----|
| `educationId` | `long` |
| `studentId` | `UUID` |
| `startYear` | `int` |
| `endYear` | `int` |

### `UpdateInstitutionReq`

| Поле | Тип |
|------|-----|
| `educationId` | `long` |
| `studentId` | `UUID` |
| `startYear` | `int` |
| `endYear` | `int` |

### `InstitutionDTO`

| Поле | Тип |
|------|-----|
| `educationId` | `long` |
| `studentId` | `UUID` |
| `institution` | `InstitutionRes` |

### `InstitutionRes`

| Поле | Тип |
|------|-----|
| `id` | `long` |
| `startYear` | `int` |
| `endYear` | `int` |

### `FilterInstitutionReq`

| Поле | Тип |
|------|-----|
| `studentId` | `UUID` |
| `educationId` | `Long` |

---

## Portfolio (`logic.portfolio.dto`)

### `AddPortfolioReq`

| Поле | Тип |
|------|-----|
| `name` | `String` |
| `link` | `String` |
| `additionalInfo` | `String` |
| `studentId` | `UUID` |

### `PortfolioDTO`

| Поле | Тип |
|------|-----|
| `id` | `long` |
| `name` | `String` |
| `link` | `String` |
| `additionalInfo` | `String` |
| `studentId` | `UUID` |

### `FilterPortfolioReq`

| Поле | Тип |
|------|-----|
| `studentId` | `UUID` |

---

## Skill (`logic.skill.dto`)

### `AddSkillReq`

| Поле | Тип |
|------|-----|
| `name` | `String` |

### `UpdateSkillReq`

| Поле | Тип |
|------|-----|
| `name` | `String` |

### `SkillDTO`

| Поле | Тип |
|------|-----|
| `id` | `long` |
| `name` | `String` |

### `FilterSkillReq`

| Поле | Тип |
|------|-----|
| `name` | `String` |

---

## Speciality (`logic.speciality.dto`)

### `AddSpecialityReq`

| Поле | Тип |
|------|-----|
| `name` | `String` |

### `UpdateSpecialityReq`

| Поле | Тип |
|------|-----|
| `name` | `String` |

### `SpecialityDTO`

| Поле | Тип |
|------|-----|
| `id` | `long` |
| `name` | `String` |

### `FilterSpecialityReq`

| Поле | Тип |
|------|-----|
| `name` | `String` |

---

## Sync (`logic.sync.dto`)

### `SyncDTO`

| Поле | Тип |
|------|-----|
| `type` | `SyncTypeEnum` |
| `id` | `UUID` |

### `SyncUpdateReq`

| Поле | Тип |
|------|-----|
| `userId` | `String` |
| `type` | `SyncTypeEnum` |
