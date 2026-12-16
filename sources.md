
# KHOJ – Data Collection Sources

## 1. Project Information

**Project Name:** KHOJ – Education Consultancy Finder  
**SDG:** SDG 4 – Quality Education  
**Study Area:** Putalisadak, New Baneshwor, Dillibazar and Baghbazar, Kathmandu, Nepal  
**Total Records:** 15  
**Data File:** data.json

## 2. Data Collection Methodology

The data for KHOJ were collected through direct office visits, telephone enquiries and discussions with consultancy representatives.

The collected information is organised into six fields: consultancy name, address, area, study destinations, application charge and opening hours.

This document maintains the collection sources, dates and verification status for each of the 15 consultancy records.

## 3. Consultancy Data Source Register

| S.N. | Consultancy Name | Area | Collection Method | Information Source | Collection Date | Verification Status |
|---|---|---|---|---|---|---|
| 1 | Bravo International Education Pvt. Ltd. | Putalisadak | Office Visit | CEO | 12 Dec | Verified |
| 2 | Global Education Consultancy | New Baneshwor | Asked Staff/Person | Receptionist | 13 Dec | Collected |
| 3 | Apace International Institute Pvt. Ltd. | Putalisadak | Office Visit | CEO | 12 Dec | Verified |
| 4 | Neo Valley Education | Putalisadak | Office Visit | Documentation Officer | 12 Dec | Verified |
| 5 | Platinum Educational Consultancy Pvt. Ltd. | Dillibazar | Phone Call | CEO | 13 Dec | Verified |
| 6 | Shine Educational Consultancy | Dillibazar | Phone Call | CEO | 13 Dec | Verified |
| 7 | Horizon Global Education Pvt. Ltd. | Baghbazar | Phone Call | CEO | 13 Dec | Verified |
| 8 | Education Planet Pvt. Ltd. | Baghbazar | Asked Staff/Person | Receptionist | 14 Dec | Collected |
| 9 | PTC Learning Institute | New Baneshwor | Phone Call | CEO | 13 Dec | Verified |
| 10 | Grace International | New Baneshwor | Asked Staff/Person | Senior Counselor | 12 Dec | Collected |
| 11 | Career Consult Pvt. Ltd. | New Baneshwor | Phone Call | CEO | 11 Dec | Verified |
| 12 | SRI Education Consultancy | Dillibazar | Phone Call | CEO | 12 Dec | Verified |
| 13 | Pacific International Study Abroad Consultancy | Baghbazar | Phone Call | CEO | 13 Dec | Verified |
| 14 | Tithonus Education Consultancy | Putalisadak | Office Visit | CEO | 13 Dec | Verified |
| 15 | J and B Global Education Consultancy | Dillibazar | Phone Call | CEO | 12 Dec | Verified |

## 4. Data Fields

Each consultancy record contains the following information:

1. **Name:** Name of the educational consultancy.
2. **Address:** Location of the consultancy office.
3. **Area:** Geographic category used for filtering.
4. **Study Destinations:** Countries or destinations for which educational guidance is offered.
5. **Application Charge:** Reported application or service charge in Nepalese Rupees.
6. **Opening Hours:** Reported operating days and hours.

The records are stored in `data.json` and loaded dynamically using JavaScript `fetch()`.

## 5. Verification Summary

| Verification Status | Number of Records |
|---|---:|
| Verified | 12 |
| Collected | 3 |
| Total | 15 |

The verification statuses reflect the original data collection register. Records marked "Collected" have not been represented as fully verified.

## 6. Data Collection Notes

- Collection dates were recorded as 11–14 December; the year was not specified in the source register.
- Individual fields confirmed during each enquiry were not separately recorded.
- No private telephone numbers of individuals are included.
- No supporting website URLs were recorded in the collection register.
- The information is based on the reported collection activities and has not been independently verified through external sources.

## 7. Data Usage

The collected consultancy information is used in the KHOJ website to support:

- Dynamic consultancy card generation
- Text-based search
- Area-based filtering
- Application charge sorting
- Matching consultancy count
- Average application charge calculation

The website is developed as part of the SDG 4 – Quality Education local impact assignment.

## 8. Data Limitations

Application charges, study destinations and operating hours may change over time. Users should confirm current information directly with the respective consultancy before making decisions.

The website is an academic information project and does not independently endorse or certify the listed consultancies.

