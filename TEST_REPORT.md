
cd D:\Event-Ticket-Booking

@'
# EVENT TICKET BOOKING SYSTEM
## SOFTWARE TEST REPORT

---

## 1. Project Information

| Particular | Details |
|---|---|
| Project Name | Event Ticket Booking System |
| Project Type | Full-Stack Web Application |
| Backend | Python, FastAPI |
| Frontend | React, Vite |
| Database | SQLite |
| Backend Testing | Pytest |
| API Testing | Swagger UI |
| Version Control | Git and GitHub |
| Testing Platform | Windows |

## 2. Testing Objectives

The purpose of testing is to verify that the Event Ticket Booking System works correctly and meets its functional requirements.

The testing covers:

- Backend API functionality.
- Frontend user interface and navigation.
- User authentication and authorization.
- Event management.
- Ticket booking and cancellation.
- Frontend and backend communication.
- Data validation and business rules.

## 3. Backend Testing

### 3.1 Authentication Module

| Test Case | Expected Result | Status |
|---|---|---|
| User registration | User should register successfully | PASS |
| Duplicate registration | Duplicate user should be rejected | PASS |
| Valid login | User should log in successfully | PASS |
| Invalid password | Login should be rejected | PASS |

### 3.2 Event Management Module

| Test Case | Expected Result | Status |
|---|---|---|
| Create event | Admin should create an event | PASS |
| Normal user creates event | Access should be denied | PASS |
| Retrieve events | Events should be displayed | PASS |
| Search events | Matching events should be returned | PASS |
| Update event | Event details should be updated | PASS |
| Add event seats | Available seats should increase | PASS |
| Delete event | Event should be deleted | PASS |

### 3.3 Booking Management Module

| Test Case | Expected Result | Status |
|---|---|---|
| Book tickets | Booking should be created | PASS |
| Book more than available seats | Booking should be rejected | PASS |
| View my bookings | User bookings should be displayed | PASS |
| Cancel booking | Booking should be cancelled | PASS |
| Cancel another user's booking | Access should be denied | PASS |
| Cancel the same booking twice | Second cancellation should be rejected | PASS |

### 3.4 Backend Test Execution

Command:

```bash
python -m pytest -v
```

Test Environment:

- Python: 3.14.11
- Pytest: 9.2.0
- Framework: FastAPI
- Platform: Windows

| Test Metric | Result |
|---|---:|
| Total Tests | 17 |
| Passed | 17 |
| Failed | 0 |
| Warnings | 1 |

**Backend Test Result: 17 Passed, 0 Failed.**

Note: One Starlette deprecation warning related to httpx and starlette.testclient was reported. It did not affect test execution.

## 4. Frontend Testing

The frontend was manually checked through the browser.

### 4.1 User Authentication

| Test Scenario | Verification |
|---|---|
| Registration page | Manually checked |
| Login page | Manually checked |
| Navigation | Manually checked |

### 4.2 Event Listing and Search

| Test Scenario | Verification |
|---|---|
| Display upcoming events | Manually checked |
| Search events | Manually checked |
| Category filter | Manually checked |
| Date filter | Manually checked |
| Price filter | Manually checked |
| Clear filters | Manually checked |

### 4.3 Booking Interface

| Test Scenario | Verification |
|---|---|
| Event booking interface | Pending verification |
| My Bookings page | Pending verification |
| Booking cancellation interface | Pending verification |

Note: Frontend checks are manual checks, not automated test results.

## 5. Admin Module Testing

| Test Scenario | Verification |
|---|---|
| Admin dashboard | Manually checked |
| Create event | Manually checked |
| Display newly created event | Manually checked |
| Update event | Pending verification |
| Delete event | Pending verification |
| Add available seats | Pending verification |

## 6. API Testing

Backend API documentation was accessed through Swagger UI.

Documentation URL:

http://127.0.0.1:8000/docs

API testing covers the authentication, event management, and booking endpoints. The event search endpoint was also checked with date and price filter parameters.

## 7. Integration Testing

The frontend and backend were started locally and basic communication was checked.

| Component | Verification |
|---|---|
| React frontend startup | Verified |
| FastAPI backend startup | Verified |
| Frontend-backend connection | Basic connectivity checked |
| Event listing through frontend | Checked |

Further end-to-end integration scenarios should be verified before marking the complete integration suite as passed.

## 8. Test Summary

| Testing Area | Result |
|---|---|
| Backend automated testing | 17 Passed |
| Frontend manual testing | Partially checked |
| Admin functionality | Partially checked |
| API testing | Partially checked |
| Integration testing | Basic checks completed |

## 9. Known Limitations

- Automated frontend test cases have not been implemented.
- Some admin and booking interface scenarios require further verification.
- Additional backend business-rule test cases can improve test coverage.

## 10. Conclusion

The backend test suite completed successfully with 17 passed tests and zero failures.

The frontend application was launched successfully, and the event listing, search, date filter, price filter, and clear filter functionality were manually checked.

The project has completed its initial testing phase. Additional verification of pending frontend, admin, and integration scenarios is recommended before final submission.

---

**Project:** Event Ticket Booking System  
**Document:** Software Test Report
'@ | Set-Content -Path "TEST_REPORT.md" -Encoding UTF8
