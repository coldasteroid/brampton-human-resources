// ============================================================================
// Seed Data — HR Policies (30+ policies with detailed content for RAG)
// ============================================================================

import type { Policy } from '@/lib/types';

const now = '2025-01-15T00:00:00.000Z';

export const policies: Policy[] = [
  // ---------------------------------------------------------------------------
  // EMPLOYEE PAYMENT & BENEFITS
  // ---------------------------------------------------------------------------
  {
    id: 'policy-001',
    title: 'Salary Administration Policy',
    policyNumber: 'HRM-210',
    category: 'Employee Payment & Benefits',
    summary:
      'Establishes the framework for salary administration, pay grades, and compensation adjustments for all City of Brampton employees.',
    content: `1. PURPOSE AND SCOPE

This policy establishes the principles and procedures governing the administration of salaries for all employees of the City of Brampton. It applies to all full-time, part-time, and contract employees across all departments, except where superseded by a collective agreement.

2. POLICY STATEMENT

The City of Brampton is committed to providing fair, equitable, and competitive compensation that attracts and retains qualified employees, reflects the value of work performed, and aligns with the City's fiscal responsibilities to taxpayers. Compensation decisions shall be free from discrimination on any ground protected under the Ontario Human Rights Code.

3. PAY STRUCTURE AND JOB EVALUATION

All positions are classified within the City's job evaluation system and assigned to a pay band based on factors including skill, effort, responsibility, and working conditions. The pay structure is reviewed annually against municipal comparators and market data. Pay equity adjustments are made in accordance with the Ontario Pay Equity Act.

Each pay band consists of a minimum, midpoint, and maximum salary. New employees are typically hired at the minimum of the pay band unless their qualifications, experience, or market conditions justify a higher starting salary, as approved by the hiring manager and the Director of Human Resources.

4. SALARY PROGRESSION

Employees progress through their pay band based on satisfactory or better performance, assessed through the City's annual performance management process. Step increases within a pay band are effective on the employee's anniversary date. Employees who receive an overall rating of "Does Not Meet Expectations" are not eligible for a step increase until performance improves to a satisfactory level.

5. ACTING PAY AND TEMPORARY ASSIGNMENTS

An employee who is temporarily assigned to perform the duties of a higher-classified position for a period of ten (10) or more consecutive working days is entitled to acting pay. Acting pay is calculated as the greater of the minimum of the higher pay band or a five percent (5%) increase over the employee's current salary. The assignment must be approved in advance by the department head.

6. RESPONSIBILITIES

Human Resources is responsible for maintaining the pay structure, conducting market surveys, and ensuring compliance with the Pay Equity Act. Department heads are responsible for recommending salary placements within approved pay bands. The Chief Administrative Officer approves any exceptions to the standard salary administration guidelines.`,
    effectiveDate: '2021-01-01',
    reviewDate: '2024-01-01',
    version: '3.0',
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'policy-002',
    title: 'Compensation for Additional Hours',
    policyNumber: 'HRM-215',
    category: 'Employee Payment & Benefits',
    summary:
      'Governs overtime, lieu time, and compensation for hours worked beyond regular schedules in compliance with the Ontario Employment Standards Act.',
    content: `1. PURPOSE AND SCOPE

This policy establishes the rules for compensation of hours worked beyond an employee's regular work schedule at the City of Brampton. It applies to all non-management employees unless otherwise specified in an applicable collective agreement.

2. POLICY STATEMENT

The City of Brampton compensates employees for additional hours worked in accordance with the Ontario Employment Standards Act, 2000 (ESA) and applicable collective agreements. Overtime work must be authorized in advance by the employee's direct supervisor or department head.

3. OVERTIME ELIGIBILITY AND RATES

Non-management employees who work beyond forty-four (44) hours in a work week, or beyond their regularly scheduled daily hours, are eligible for overtime compensation. Overtime is compensated at a rate of one and one-half (1.5) times the employee's regular hourly rate. Work performed on a designated paid holiday is compensated at the premium holiday rate of two (2) times the regular rate plus the holiday pay.

Management and excluded employees are expected to manage their own schedules and are not eligible for overtime pay. However, they may receive compensating time off at the discretion of their department head.

4. LIEU TIME

Where mutually agreed upon by the employee and the supervisor, overtime hours may be banked as lieu time instead of being paid out. Lieu time is banked at the applicable overtime rate (e.g., 1.5 hours of lieu time for each overtime hour worked at time-and-a-half). Banked lieu time must be used within three (3) months of being earned or will be automatically paid out on the next available pay period.

5. CALL-BACK AND STANDBY

Employees who are called back to work outside their regular hours receive a minimum of three (3) hours pay at their overtime rate, regardless of the actual time worked. Employees assigned to standby duty receive standby pay as outlined in the applicable collective agreement or employment contract.

6. RECORD KEEPING

All overtime, lieu time, and additional hours must be accurately recorded in the City's time and attendance system. Supervisors are responsible for reviewing and approving overtime records within five (5) business days of the pay period in which the overtime was worked.`,
    effectiveDate: '2021-01-01',
    reviewDate: '2024-01-01',
    version: '2.0',
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },

  // ---------------------------------------------------------------------------
  // EMPLOYEE LEAVES
  // ---------------------------------------------------------------------------
  {
    id: 'policy-003',
    title: 'Bereavement Leave',
    policyNumber: 'HRM-230',
    category: 'Employee Leaves',
    summary:
      'Provides paid bereavement leave for employees following the death of a family member, in accordance with the ESA and City policies.',
    content: `1. PURPOSE AND SCOPE

This policy provides for paid time off for employees of the City of Brampton following the death of a family member. It applies to all regular full-time and part-time employees. Contract employees are entitled to unpaid bereavement leave as provided under the Ontario Employment Standards Act, 2000.

2. POLICY STATEMENT

The City of Brampton recognizes the need for employees to take time away from work to grieve and attend to matters related to the death of a family member. Employees are entitled to paid bereavement leave without loss of seniority, benefits, or pay.

3. ENTITLEMENTS

Employees are entitled to the following bereavement leave:

a) Five (5) consecutive working days for the death of a spouse, common-law partner, child (including stepchild, foster child), parent (including stepparent), or sibling.

b) Three (3) consecutive working days for the death of a grandparent, grandchild, parent-in-law, sibling-in-law, son-in-law, or daughter-in-law.

c) One (1) working day for the death of an aunt, uncle, niece, nephew, or cousin.

Where the funeral or memorial service requires travel of more than 500 kilometres, an additional two (2) days of leave may be granted at the discretion of the department head.

4. NOTIFICATION AND DOCUMENTATION

Employees must notify their supervisor as soon as reasonably possible of the need for bereavement leave. Employees may be required to provide reasonable documentation, such as a death certificate or obituary notice, upon return to work.

5. ADDITIONAL LEAVE

If an employee requires additional time beyond the entitlements listed above, they may request the use of personal leave days, vacation days, or unpaid leave of absence, subject to the approval of their supervisor.`,
    effectiveDate: '2020-07-01',
    reviewDate: '2023-07-01',
    version: '2.0',
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'policy-004',
    title: 'Emergency Leave (Declared Emergencies)',
    policyNumber: 'HRM-235',
    category: 'Employee Leaves',
    summary:
      'Outlines leave provisions during declared emergencies under the Emergency Management and Civil Protection Act.',
    content: `1. PURPOSE AND SCOPE

This policy establishes leave provisions for City of Brampton employees during declared emergencies under the Ontario Emergency Management and Civil Protection Act (EMCPA) or Infectious Disease Emergency Leave provisions under the ESA. It applies to all City employees.

2. POLICY STATEMENT

The City of Brampton is committed to supporting employees during declared emergencies while maintaining essential municipal services. Employees who are unable to work due to a declared emergency are entitled to job-protected leave as prescribed by law.

3. ELIGIBILITY AND ENTITLEMENTS

During a declared emergency, employees who are unable to perform their duties due to circumstances arising from the emergency (including but not limited to facility closures, quarantine orders, or childcare disruptions) are entitled to emergency leave. This leave is job-protected under the ESA.

For declared emergencies, the City will provide paid emergency leave for up to ten (10) working days. Beyond this period, employees may use accumulated sick leave, personal leave, or vacation days. Unpaid leave may be granted in accordance with the ESA.

4. ESSENTIAL SERVICES

Employees designated as essential service workers may be required to report to work during a declared emergency. Essential service designations are determined by department heads in consultation with the Emergency Operations Centre. Essential service workers who are required to work during a declared emergency receive premium pay as determined by the CAO.

5. REMOTE WORK

Where feasible and at the direction of the department head, employees may be assigned to work remotely during an emergency. Employees working remotely during an emergency are expected to maintain regular working hours and remain available for communication during their scheduled shifts.

6. RETURN TO WORK

Employees returning from emergency leave will be reinstated to the same or a comparable position without loss of seniority or benefits, in accordance with the ESA.`,
    effectiveDate: '2020-03-15',
    reviewDate: '2023-03-15',
    version: '2.1',
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'policy-005',
    title: 'Jury Duty Leave',
    policyNumber: 'HRM-232',
    category: 'Employee Leaves',
    summary:
      'Provides for paid leave when employees are summoned for jury duty or as a witness in court proceedings.',
    content: `1. PURPOSE AND SCOPE

This policy provides for paid leave for City of Brampton employees who are summoned to serve as jurors or required to attend as witnesses in court proceedings not arising from City employment. It applies to all regular full-time and part-time employees.

2. POLICY STATEMENT

The City of Brampton recognizes jury service and court witness duty as civic obligations. Employees are entitled to paid leave of absence for the duration of jury duty or witness service, subject to the conditions outlined in this policy.

3. ENTITLEMENTS

Employees summoned for jury duty or subpoenaed as a witness in proceedings unrelated to their employment are entitled to leave with pay for each day of required attendance at court. The employee must remit to the City any jury duty or witness fees received, exclusive of mileage, meal, or accommodation allowances.

On any day where the employee is excused from court duty before the end of their regular shift, they are expected to report to work for the balance of the shift, provided travel time permits.

4. NOTIFICATION AND DOCUMENTATION

Employees must notify their supervisor immediately upon receipt of a jury summons or witness subpoena and provide a copy of the summons or subpoena. Upon completion of jury duty or witness service, employees must provide documentation from the court confirming the dates of attendance.

5. EXTENDED JURY DUTY

For jury service extending beyond twenty (20) working days, the employee's continued entitlement to full pay will be reviewed by Human Resources in consultation with the department head.`,
    effectiveDate: '2019-01-01',
    reviewDate: '2022-01-01',
    version: '1.5',
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'policy-006',
    title: 'Personal Leave of Absence',
    policyNumber: 'HRM-233',
    category: 'Employee Leaves',
    summary:
      'Governs requests for unpaid personal leave of absence beyond statutory entitlements.',
    content: `1. PURPOSE AND SCOPE

This policy governs requests for unpaid personal leave of absence for City of Brampton employees. It applies to regular full-time and part-time employees who have completed their probationary period.

2. POLICY STATEMENT

The City recognizes that employees may require extended time away from work for personal reasons not covered by other leave provisions. Personal leave of absence is discretionary and will be considered based on the operational needs of the department and the employee's work record.

3. ELIGIBILITY AND DURATION

Employees who have completed at least one (1) year of continuous service may request a personal leave of absence for a period of up to twelve (12) months. The CAO may approve leaves beyond twelve months in exceptional circumstances.

4. APPLICATION PROCESS

Requests for personal leave must be submitted in writing to the employee's department head at least thirty (30) days in advance of the requested start date, or as soon as circumstances permit. The request must include the reason for the leave, the proposed start and end dates, and a transition plan for the employee's duties.

The department head will forward the request with a recommendation to Human Resources for review. Approval authority rests with the department head for leaves of up to three (3) months, and with the CAO for leaves exceeding three months.

5. CONDITIONS OF LEAVE

During an approved personal leave, the employee does not accrue seniority, vacation, or sick leave credits. The employee may maintain benefit coverage during the leave by paying the full cost of premiums (both employee and employer portions). The City does not guarantee the availability of the same position upon the employee's return, but will make reasonable efforts to place the employee in a comparable position.

6. RETURN TO WORK

Employees must confirm their intention to return to work in writing at least fifteen (15) working days before the end of the approved leave. Failure to return on the scheduled date or to request an extension may result in the employee being deemed to have resigned.`,
    effectiveDate: '2019-06-01',
    reviewDate: '2022-06-01',
    version: '2.0',
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'policy-007',
    title: 'Pregnancy & Parental Leave',
    policyNumber: 'HRM-240',
    category: 'Employee Leaves',
    summary:
      'Provides for pregnancy and parental leave entitlements in accordance with the Ontario Employment Standards Act and City supplemental benefits.',
    content: `1. PURPOSE AND SCOPE

This policy outlines the entitlements and procedures for pregnancy leave and parental leave for employees of the City of Brampton. It applies to all regular full-time and part-time employees and is aligned with the Ontario Employment Standards Act, 2000 (ESA).

2. POLICY STATEMENT

The City of Brampton supports employees through life events including the birth or adoption of a child. The City complies with all statutory requirements under the ESA and provides supplemental benefits to eligible employees.

3. PREGNANCY LEAVE

A pregnant employee who has been employed by the City for at least thirteen (13) weeks before the expected date of birth is entitled to up to seventeen (17) weeks of unpaid pregnancy leave. The leave may begin up to seventeen weeks before the expected due date and must start no later than the date of birth.

The employee must provide the City with at least two (2) weeks' written notice of the start date of the leave and, if requested, a certificate from a qualified health practitioner confirming the pregnancy and the expected date of birth.

4. PARENTAL LEAVE

An employee who has been employed by the City for at least thirteen (13) weeks and is the parent of a child (including birth, adoption, or a child in a relationship of permanence) is entitled to unpaid parental leave. Employees who take pregnancy leave are entitled to up to sixty-one (61) weeks of parental leave. Employees who do not take pregnancy leave are entitled to up to sixty-three (63) weeks.

Parental leave must begin within seventy-eight (78) weeks of the child's birth or the date the child first came into the employee's custody, care, and control.

5. SUPPLEMENTAL EMPLOYMENT BENEFITS (SUB) PLAN

Eligible employees who qualify for Employment Insurance (EI) maternity or parental benefits will receive a City top-up to bring their total income to seventy-five percent (75%) of their regular weekly earnings for a period of up to seventeen (17) weeks for pregnancy leave and up to twelve (12) weeks for parental leave. To be eligible, the employee must have completed at least one year of continuous service and must commit to returning to work for at least six (6) months following the leave.

6. RETURN TO WORK AND JOB PROTECTION

Upon return from pregnancy or parental leave, the employee will be reinstated to the same position or, if the position no longer exists, to a comparable position with no less pay and no loss of seniority or benefits accrued prior to the leave, in accordance with the ESA.`,
    effectiveDate: '2022-01-01',
    reviewDate: '2025-01-01',
    version: '3.0',
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'policy-008',
    title: 'Reservist Leave',
    policyNumber: 'HRM-220',
    category: 'Employee Leaves',
    summary:
      'Provides job-protected leave for employees who are members of the Canadian Armed Forces Reserve.',
    content: `1. PURPOSE AND SCOPE

This policy provides for job-protected leave for City of Brampton employees who are reservists in the Canadian Armed Forces. It applies to all regular employees and is compliant with the Ontario Employment Standards Act, 2000.

2. POLICY STATEMENT

The City of Brampton recognizes and supports the contribution of employees who serve as members of the Canadian Armed Forces Reserve. Employees who are reservists are entitled to unpaid job-protected leave for military service, training, and related activities.

3. ENTITLEMENTS

Employees who are reservists are entitled to unpaid leave for the following purposes:

a) Deployment to a Canadian Armed Forces operation outside Canada, including pre-deployment and post-deployment activities.
b) Deployment to a Canadian Armed Forces operation inside Canada to deal with an emergency or its aftermath, as designated by the Minister of National Defence.
c) Annual military training for a period of up to two (2) weeks per year.
d) Such other military service as may be prescribed under the ESA.

4. NOTIFICATION AND DOCUMENTATION

Employees must provide their supervisor with as much advance notice as is reasonable in the circumstances. The employee must provide documentation from the Canadian Armed Forces confirming the requirement for military service. Where operational security prevents advance notice, the employee must notify the City as soon as reasonably possible.

5. REINSTATEMENT

Upon completion of reservist leave, the employee will be reinstated to the same position or, if the position no longer exists, to a comparable position. The employee must provide at least two (2) weeks' notice of their intended return date, or as soon as is reasonable given the circumstances.

6. BENEFITS DURING LEAVE

Employees on reservist leave may continue to participate in benefit plans by paying the full cost of premiums. Seniority continues to accrue during the leave.`,
    effectiveDate: '2020-01-01',
    reviewDate: '2023-01-01',
    version: '1.5',
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'policy-009',
    title: 'Voting Leave',
    policyNumber: 'HRM-234',
    category: 'Employee Leaves',
    summary:
      'Ensures employees have sufficient time to vote in federal, provincial, and municipal elections as required by law.',
    content: `1. PURPOSE AND SCOPE

This policy ensures that City of Brampton employees have sufficient time to exercise their right to vote in federal, provincial, and municipal elections. It applies to all employees of the City of Brampton.

2. POLICY STATEMENT

The City of Brampton is committed to supporting the democratic rights of its employees. In accordance with the Canada Elections Act and the Ontario Election Act, employees are entitled to paid time off to vote in federal, provincial, and municipal elections.

3. ENTITLEMENTS

Federal Elections: Under the Canada Elections Act, every employee who is an eligible voter is entitled to three (3) consecutive hours during polling hours to cast their vote. If the employee's work schedule already provides three consecutive hours during polling hours, no additional time off is required. If it does not, the employer must grant sufficient paid time off to provide three consecutive hours.

Provincial Elections: Under the Ontario Election Act, every employee who is an eligible voter is entitled to three (3) consecutive hours during polling hours to cast their vote, under the same conditions as federal elections.

Municipal Elections: The City provides up to two (2) hours of paid time off for employees to vote in municipal elections where their work schedule does not otherwise permit sufficient time.

4. SCHEDULING

The time off for voting is determined by the employee's supervisor, taking into account operational requirements. The supervisor should accommodate the employee's preference for voting at the beginning or end of the shift where possible. Employees must notify their supervisor at least two (2) days in advance if they will require time off to vote.

5. ADVANCE VOTING

Employees are encouraged to take advantage of advance voting opportunities where their regular work schedule conflicts with election day voting hours. However, advance voting does not eliminate the statutory entitlement to time off on election day.`,
    effectiveDate: '2018-01-01',
    reviewDate: '2022-01-01',
    version: '1.0',
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'policy-010',
    title: 'Vacation Policy',
    policyNumber: 'HRM-250',
    category: 'Employee Leaves',
    summary:
      'Establishes vacation entitlements, accrual, scheduling, and carry-over provisions for all City employees.',
    content: `1. PURPOSE AND SCOPE

This policy establishes vacation entitlements and procedures for all regular full-time and part-time employees of the City of Brampton. Vacation entitlements for unionized employees are governed by the applicable collective agreement, which takes precedence where there is a conflict with this policy.

2. POLICY STATEMENT

The City of Brampton recognizes that vacation time is essential for employee well-being and work-life balance. All employees are encouraged to take their full annual vacation entitlement. The City complies with the minimum vacation standards set out in the Ontario Employment Standards Act, 2000.

3. VACATION ENTITLEMENTS

Non-union employees are entitled to vacation based on years of continuous service as follows:

a) Less than 5 years of service: fifteen (15) working days (3 weeks)
b) 5 to less than 10 years of service: twenty (20) working days (4 weeks)
c) 10 to less than 20 years of service: twenty-five (25) working days (5 weeks)
d) 20 or more years of service: thirty (30) working days (6 weeks)

Part-time employees receive vacation on a prorated basis according to their regular hours of work.

4. VACATION SCHEDULING

Employees must submit their vacation requests through the City's time and attendance system at least two (2) weeks in advance for requests of five (5) or more consecutive days, and at least three (3) business days in advance for shorter requests. Supervisors will approve vacation requests based on operational requirements and, where there are competing requests, seniority within the work unit.

The City encourages employees to take at least two (2) consecutive weeks of vacation per year for restorative purposes.

5. CARRY-OVER

Employees may carry over up to five (5) unused vacation days to the following calendar year, subject to the approval of their department head. Any carry-over days must be used by March 31 of the following year. In exceptional circumstances, the CAO may approve additional carry-over.

6. VACATION PAY ON TERMINATION

Upon termination of employment, employees will be paid out any earned but unused vacation entitlement in accordance with the ESA.`,
    effectiveDate: '2021-04-01',
    reviewDate: '2024-04-01',
    version: '2.5',
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },

  // ---------------------------------------------------------------------------
  // EMPLOYEE RELATIONS
  // ---------------------------------------------------------------------------
  {
    id: 'policy-011',
    title: 'Attendance Management Policy',
    policyNumber: 'HRM-300',
    category: 'Employee Relations',
    summary:
      'Establishes expectations for regular attendance and outlines the process for managing attendance concerns.',
    content: `1. PURPOSE AND SCOPE

This policy establishes the City of Brampton's expectations for regular and reliable attendance and provides a framework for managing attendance concerns in a supportive and fair manner. It applies to all City employees.

2. POLICY STATEMENT

Regular and reliable attendance is a fundamental requirement of employment with the City of Brampton. The City recognizes that employees may be absent from work for legitimate reasons and supports employees in returning to regular attendance. At the same time, chronic or patterned absenteeism impacts service delivery, team morale, and operational costs, and must be addressed.

3. EMPLOYEE RESPONSIBILITIES

Employees are expected to report for work as scheduled and on time, notify their supervisor of any absence as soon as possible and no later than one (1) hour before the start of their scheduled shift, provide reasons for the absence and an expected date of return, and provide medical documentation when requested in accordance with this policy.

4. MEDICAL DOCUMENTATION

The City may request a medical note from a qualified health practitioner when an employee is absent for three (3) or more consecutive working days, when there is a pattern of absences, or when the employee is returning from a leave related to a medical condition. The City will not request a diagnosis. Medical notes should confirm the employee's inability to work and the expected return date.

5. ATTENDANCE SUPPORT PROGRAM

Employees whose absenteeism exceeds the departmental or corporate average may be referred to the Attendance Support Program. This is a non-disciplinary process designed to identify barriers to regular attendance, connect employees with available supports (EAP, accommodation, return-to-work planning), and establish attendance improvement goals. The program consists of three stages with increasing levels of management involvement, culminating in a review by Human Resources if attendance does not improve.

6. ACCOMMODATION

The City will accommodate employees with disabilities that affect their attendance in accordance with the Ontario Human Rights Code, to the point of undue hardship. Accommodation requests are managed through Human Resources in consultation with the employee and appropriate medical professionals.`,
    effectiveDate: '2020-09-01',
    reviewDate: '2023-09-01',
    version: '2.0',
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'policy-012',
    title: 'Employee Discipline Policy',
    policyNumber: 'HRM-310',
    category: 'Employee Relations',
    summary:
      'Outlines the principles and procedures for progressive discipline of City employees.',
    content: `1. PURPOSE AND SCOPE

This policy establishes the principles and procedures for addressing employee conduct and performance issues through progressive discipline. It applies to all City of Brampton employees and is subject to the provisions of any applicable collective agreement.

2. POLICY STATEMENT

The City of Brampton is committed to treating all employees fairly and consistently when addressing conduct or performance issues. The primary goal of discipline is to correct behaviour and support the employee in meeting expectations, rather than to punish. Progressive discipline is applied in a manner that is proportionate to the severity of the infraction, considers the employee's overall employment record, and respects the principles of procedural fairness.

3. PROGRESSIVE DISCIPLINE STEPS

The City generally follows a progressive discipline approach consisting of:

a) Verbal Warning: A documented conversation between the supervisor and the employee identifying the concern and expected improvement.
b) Written Warning: A formal written notice outlining the concern, previous discussions, expected standards, and consequences of continued non-compliance.
c) Suspension Without Pay: A suspension for a specified period, with the length proportionate to the severity and frequency of the infraction.
d) Termination: Termination of employment for just cause when other corrective measures have been exhausted or the infraction is sufficiently serious to warrant immediate termination.

The City may skip steps in the progressive discipline process where the severity of the misconduct warrants it, including but not limited to cases involving theft, fraud, violence, or serious breaches of safety.

4. INVESTIGATION

Before imposing discipline beyond a verbal warning, the supervisor or Human Resources will conduct a fair and timely investigation. The employee has the right to know the nature of the allegation, to respond to the allegation, and to have a union representative or support person present at any investigatory meeting.

5. DOCUMENTATION AND RECORDS

All disciplinary actions are documented and placed in the employee's personnel file maintained by Human Resources. Employees may review their personnel file upon request. Disciplinary records are retained in accordance with the City's records retention schedule and applicable privacy legislation.`,
    effectiveDate: '2019-04-01',
    reviewDate: '2022-04-01',
    version: '2.5',
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'policy-013',
    title: 'Employment Status Policy',
    policyNumber: 'HRM-320',
    category: 'Employee Relations',
    summary:
      'Defines employment categories (full-time, part-time, contract) and the associated entitlements and conditions.',
    content: `1. PURPOSE AND SCOPE

This policy defines the categories of employment at the City of Brampton and the associated terms and conditions. It applies to all employees and supplements the terms of individual employment agreements and collective agreements.

2. EMPLOYMENT CATEGORIES

a) Full-Time Regular: Employees who are scheduled to work the standard work week (35 or 40 hours depending on the position) on a continuing basis. Full-time regular employees are entitled to the full range of City benefits and leave provisions.

b) Part-Time Regular: Employees who are scheduled to work less than the standard work week on a continuing basis. Part-time regular employees receive prorated benefits and leave entitlements based on their regular scheduled hours.

c) Contract: Employees hired for a specified term or project. Contract employees may be full-time or part-time for the duration of their contract. Benefit entitlement depends on the contract duration: contracts of six (6) months or more typically include benefits; shorter contracts do not, unless otherwise specified.

d) Seasonal: Employees hired for seasonal work programs (e.g., summer recreation, winter maintenance). Seasonal employees are employed on a recurring basis for defined periods and are not entitled to benefits unless otherwise specified.

e) Student/Co-op: Post-secondary students employed through co-operative education or internship programs. Student employees are not entitled to benefits.

3. PROBATIONARY PERIOD

New full-time and part-time regular employees serve a probationary period of six (6) months. Contract employees serve a probationary period proportionate to the contract term, to a minimum of three (3) months. During probation, employment may be terminated without cause upon provision of the notice or pay in lieu required by the ESA.

4. CONVERSION OF STATUS

Contract employees who are offered a regular position are credited with their continuous contract service for the purposes of vacation and seniority calculations.`,
    effectiveDate: '2020-01-01',
    reviewDate: '2023-01-01',
    version: '2.0',
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'policy-014',
    title: 'Hours of Work & Right to Disconnect',
    policyNumber: 'HRM-200',
    category: 'Employee Relations',
    summary:
      'Establishes standard hours of work and the right to disconnect from work-related communications outside of working hours.',
    content: `1. PURPOSE AND SCOPE

This policy establishes the standard hours of work for City of Brampton employees and implements the right to disconnect from work, as required by the Ontario Employment Standards Act, 2000 (as amended by the Working for Workers Act, 2021). It applies to all employees.

2. STANDARD HOURS OF WORK

The standard work week for most City employees is thirty-five (35) hours, Monday to Friday, typically scheduled between 8:30 a.m. and 4:30 p.m. with a one-hour unpaid lunch break. Certain positions (including operations, transit, fire, and by-law enforcement) have alternative schedules to support 24/7 service delivery. Alternative schedules are established by department heads in accordance with operational requirements and applicable collective agreements.

3. FLEXIBLE WORK HOURS

Subject to operational requirements and supervisor approval, employees may adjust their start and end times within a flex-time window of 7:00 a.m. to 6:00 p.m., provided they work their full daily hours and are available during core hours of 10:00 a.m. to 3:00 p.m.

4. RIGHT TO DISCONNECT

In accordance with the ESA, the City of Brampton recognizes employees' right to disconnect from work-related communications outside of their regular working hours. This includes the right to not engage with work-related emails, phone calls, video calls, or other messages.

Employees are not required to respond to work-related communications outside of their scheduled working hours except in the following circumstances: genuine emergencies that pose a risk to public safety or City property, employees in on-call or standby roles during their designated periods, and time-sensitive matters during Council or budget deliberations as identified by the department head.

5. MANAGER RESPONSIBILITIES

Managers and supervisors should model the right to disconnect by scheduling emails and meetings within working hours where possible. When sending communications outside working hours, managers should not expect or require an immediate response. The City encourages the use of delayed-send email features when composing messages outside of business hours.

6. MEAL AND REST BREAKS

All employees are entitled to an unpaid eating period of at least thirty (30) minutes after no more than five (5) consecutive hours of work, in accordance with the ESA. Employees in certain operational roles may have modified break schedules as outlined in applicable collective agreements.`,
    effectiveDate: '2022-06-02',
    reviewDate: '2025-06-02',
    version: '1.0',
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'policy-015',
    title: 'Paid Holidays',
    policyNumber: 'HRM-252',
    category: 'Employee Relations',
    summary:
      'Lists the designated paid holidays observed by the City and outlines entitlements for employees required to work on holidays.',
    content: `1. PURPOSE AND SCOPE

This policy establishes the paid holidays observed by the City of Brampton and the entitlements of employees who are required to work on those days. It applies to all regular employees.

2. DESIGNATED PAID HOLIDAYS

The City of Brampton observes the following paid holidays:

New Year's Day, Family Day, Good Friday, Easter Monday, Victoria Day, Canada Day, Civic Holiday (first Monday in August), Labour Day, National Day for Truth and Reconciliation (September 30), Thanksgiving Day, Remembrance Day, Christmas Day, Boxing Day, and such other days as may be declared by Council.

This exceeds the nine (9) statutory public holidays under the Ontario Employment Standards Act, providing employees with additional paid holidays as a City benefit.

3. ENTITLEMENTS

Employees who are not required to work on a paid holiday receive the day off with regular pay. Employees who qualify for public holiday pay under the ESA and are required to work on a designated paid holiday receive their regular pay for the day plus premium pay of one and one-half (1.5) times their regular rate for all hours worked, or a substitute day off with public holiday pay at a later date, at the employee's election and subject to operational requirements.

4. HOLIDAYS FALLING ON WEEKENDS

When a paid holiday falls on a Saturday or Sunday for employees with a Monday-to-Friday work schedule, the holiday will be observed on the preceding Friday or following Monday, as determined by the City. The specific observance schedule is communicated annually by Human Resources.

5. RELIGIOUS AND CULTURAL OBSERVANCES

The City respects the diverse religious and cultural practices of its workforce. Employees who wish to observe religious or cultural holidays not listed above may request the use of personal leave days, vacation days, or unpaid leave. The City will make reasonable efforts to accommodate such requests under the duty to accommodate provisions of the Ontario Human Rights Code.`,
    effectiveDate: '2023-01-01',
    reviewDate: '2025-01-01',
    version: '3.0',
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'policy-016',
    title: 'Retirement Policy',
    policyNumber: 'HRM-340',
    category: 'Employee Relations',
    summary:
      'Outlines retirement planning support and transition provisions for employees approaching retirement.',
    content: `1. PURPOSE AND SCOPE

This policy provides information and guidance on retirement for City of Brampton employees. It applies to all regular full-time and part-time employees who participate in the Ontario Municipal Employees Retirement System (OMERS).

2. POLICY STATEMENT

The City of Brampton supports employees in planning for and transitioning into retirement. There is no mandatory retirement age for City employees, consistent with the Ontario Human Rights Code. Employees may retire at any time they are eligible to receive their OMERS pension.

3. OMERS PENSION

All eligible employees participate in the Ontario Municipal Employees Retirement System (OMERS), a defined-benefit pension plan. Normal retirement age under OMERS is 65. Early retirement is available with a reduced pension at age 55 with at least 15 years of service, or with an unreduced pension under the "Factor 90" rule (age plus years of service equals 90, with a minimum age of 60).

4. RETIREMENT PLANNING

Human Resources offers retirement planning sessions for employees within five (5) years of their anticipated retirement date. These sessions cover OMERS pension options, Canada Pension Plan and Old Age Security coordination, post-retirement benefit options, financial planning resources, and the employee's obligations regarding the return of City property and transition of knowledge.

5. NOTICE OF RETIREMENT

Employees intending to retire should provide their supervisor and Human Resources with at least three (3) months' written notice to allow for succession planning and knowledge transfer. For senior positions, six (6) months' notice is encouraged.

6. PHASED RETIREMENT

Employees approaching retirement may request a phased retirement arrangement that allows them to gradually reduce their work hours over a period of up to twelve (12) months prior to full retirement. Phased retirement requests are subject to operational requirements and OMERS regulations.`,
    effectiveDate: '2020-01-01',
    reviewDate: '2023-01-01',
    version: '2.0',
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'policy-017',
    title: 'Termination of Employment',
    policyNumber: 'HRM-350',
    category: 'Employee Relations',
    summary:
      'Establishes procedures for all forms of employment termination including resignation, dismissal, and layoff.',
    content: `1. PURPOSE AND SCOPE

This policy establishes the procedures for all forms of termination of employment at the City of Brampton, including voluntary resignation, involuntary termination (dismissal for cause and without cause), and layoff. It applies to all City employees and complements applicable collective agreement provisions.

2. VOLUNTARY RESIGNATION

Employees who wish to resign from their position should provide written notice to their supervisor and Human Resources. The recommended notice period is two (2) weeks for non-management employees and four (4) weeks for management employees. During the notice period, the employee is expected to continue performing their duties and assist with knowledge transfer.

3. INVOLUNTARY TERMINATION WITHOUT CAUSE

The City may terminate employment without cause by providing notice or pay in lieu of notice in accordance with the Ontario Employment Standards Act, 2000, and the common law, where applicable. The minimum notice under the ESA depends on the employee's length of service, ranging from one (1) week for service of three months to less than one year, up to eight (8) weeks for eight or more years of service. Employees with five or more years of service are also entitled to severance pay under the ESA if the City's payroll exceeds the statutory threshold.

4. INVOLUNTARY TERMINATION FOR CAUSE

Employment may be terminated for just cause without notice or pay in lieu of notice in cases of serious misconduct, including but not limited to fraud, theft, wilful damage to City property, violence, serious insubordination, or serious breaches of the Employee Code of Conduct. A thorough investigation must be completed before termination for cause, and the employee must be given an opportunity to respond to the allegations.

5. LAYOFF

In the event of a reduction in workforce, layoffs will be conducted in accordance with the applicable collective agreement and the ESA. Employees on layoff retain recall rights as specified in the collective agreement or their employment agreement.

6. EXIT PROCEDURES

All departing employees, regardless of the reason for termination, are required to return all City property, participate in an exit interview (voluntary), have their IT access and security credentials deactivated, and settle any outstanding financial obligations.`,
    effectiveDate: '2020-04-01',
    reviewDate: '2023-04-01',
    version: '2.5',
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'policy-018',
    title: 'Issue Resolution Process',
    policyNumber: 'HRM-360',
    category: 'Employee Relations',
    summary:
      'Establishes a multi-step process for employees to raise and resolve workplace concerns outside the grievance process.',
    content: `1. PURPOSE AND SCOPE

This policy establishes a process for non-unionized employees of the City of Brampton to raise and resolve workplace concerns. Unionized employees should refer to the grievance procedure in their collective agreement. This process does not replace the Respectful Workplace Policy complaint process or the Occupational Health and Safety complaint process.

2. POLICY STATEMENT

The City encourages open communication and the early resolution of workplace issues. Employees should feel confident that they can raise concerns without fear of reprisal. The City is committed to addressing issues promptly, fairly, and confidentially to the extent possible.

3. STEP 1 DIRECT DISCUSSION

Employees are encouraged to first attempt to resolve concerns directly with the person or persons involved. Many workplace issues arise from miscommunication or misunderstanding and can be resolved through respectful dialogue.

4. STEP 2 SUPERVISOR INVOLVEMENT

If the employee is unable to resolve the concern directly, or if the concern involves the employee's supervisor, the employee may raise the issue with their next-level manager. The manager should meet with the employee within five (5) working days, investigate the concern, and provide a response within ten (10) working days.

5. STEP 3 HUMAN RESOURCES REVIEW

If the employee is not satisfied with the response at Step 2, they may submit a written request for review to Human Resources within ten (10) working days. Human Resources will conduct an independent review of the concern and provide a written response within twenty (20) working days. The response of Human Resources at this step is final.

6. NON-RETALIATION

No employee will be subject to reprisal for raising a concern in good faith under this process. Any act of retaliation will be treated as a serious violation of this policy and will be subject to disciplinary action up to and including termination.`,
    effectiveDate: '2019-09-01',
    reviewDate: '2022-09-01',
    version: '1.5',
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'policy-019',
    title: 'Workplace Accommodation Policy',
    policyNumber: 'HRM-260',
    category: 'Employee Relations',
    summary:
      'Establishes the City\'s commitment and procedures for accommodating employees with disabilities and other protected needs.',
    content: `1. PURPOSE AND SCOPE

This policy establishes the City of Brampton's obligations and procedures for providing workplace accommodation to employees with disabilities and other needs protected under the Ontario Human Rights Code. It applies to all employees and all aspects of the employment relationship, including recruitment, terms and conditions of employment, and return to work.

2. POLICY STATEMENT

The City of Brampton is committed to providing accommodation to employees with disabilities and other needs protected under the Ontario Human Rights Code and the Accessibility for Ontarians with Disabilities Act, to the point of undue hardship. Accommodation is an ongoing process of removing barriers and providing supports to enable full participation in the workplace.

3. GROUNDS FOR ACCOMMODATION

The City provides accommodation based on any ground protected under the Ontario Human Rights Code, including but not limited to disability (physical, mental, learning), creed/religion, sex (including pregnancy and breastfeeding), family status, gender identity and gender expression, and any other ground protected by the Code.

4. ACCOMMODATION PROCESS

a) Request: The employee, or a person on their behalf, requests accommodation by contacting their supervisor or Human Resources. The request may be verbal or written.

b) Information Gathering: Human Resources works with the employee, the supervisor, and (where applicable) the employee's health care provider to understand the functional limitations and accommodation needs. The City requests only information necessary to determine the accommodation. A diagnosis is not required.

c) Identifying Solutions: The City explores accommodation options including modified duties, schedule adjustments, assistive devices, workstation modifications, reassignment, or other measures. The employee is expected to participate in the process and accept reasonable accommodation.

d) Implementation: An accommodation plan is documented and implemented, with clear timelines and responsibilities. The plan is reviewed periodically and adjusted as needed.

5. CONFIDENTIALITY

All medical and accommodation-related information is treated as confidential and shared only on a need-to-know basis. Accommodation files are maintained separately from the employee's general personnel file.

6. UNDUE HARDSHIP

The City accommodates to the point of undue hardship, considering cost, health and safety requirements, and whether there are alternative means of providing the accommodation. The determination of undue hardship is made by Human Resources in consultation with the department head and, where necessary, legal counsel.`,
    effectiveDate: '2021-09-01',
    reviewDate: '2024-09-01',
    version: '2.0',
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },

  // ---------------------------------------------------------------------------
  // ETHICS & VALUES
  // ---------------------------------------------------------------------------
  {
    id: 'policy-020',
    title: 'Employee Code of Conduct',
    policyNumber: 'HRM-100',
    category: 'Ethics & Values',
    summary:
      'Establishes the ethical standards and professional conduct expected of all City of Brampton employees.',
    content: `1. PURPOSE AND SCOPE

This Code of Conduct establishes the standards of ethical behaviour and professional conduct expected of all employees of the City of Brampton. It applies to all full-time, part-time, contract, and seasonal employees in all departments.

2. POLICY STATEMENT

As public servants, City of Brampton employees hold positions of public trust. Employees are expected to perform their duties with professionalism, integrity, and respect for the public interest. This Code of Conduct provides guidance for ethical decision-making and outlines the behaviours that are expected and those that are prohibited.

3. CORE PRINCIPLES

All employees are expected to uphold the following principles:

a) Integrity: Act honestly and transparently in all dealings. Avoid situations that could give rise to the appearance of impropriety.
b) Accountability: Accept responsibility for decisions and actions. Use public resources responsibly and in accordance with City policies.
c) Respect: Treat all persons with dignity and respect, regardless of position, background, or personal characteristics.
d) Service Excellence: Strive to deliver high-quality, responsive service to the public and to internal stakeholders.
e) Fairness: Make decisions objectively, based on merit and in accordance with applicable laws, regulations, and policies.

4. PROHIBITED CONDUCT

Employees must not engage in activities that constitute a conflict of interest (real, perceived, or potential), use their position for personal gain or to benefit friends or family, accept gifts or benefits of more than nominal value ($50) from persons or organizations doing business with the City, disclose confidential information obtained through their employment, use City resources (including equipment, vehicles, email, and internet) for personal purposes beyond incidental use, engage in political activities during working hours or using City resources, or make public statements on behalf of the City without authorization.

5. REPORTING OBLIGATIONS

Employees who become aware of conduct that violates this Code, applicable laws, or City policies have a duty to report the concern to their supervisor, Human Resources, or through the City's confidential reporting mechanism. The City prohibits retaliation against employees who report concerns in good faith.

6. CONSEQUENCES OF NON-COMPLIANCE

Violations of this Code of Conduct may result in disciplinary action up to and including termination of employment, in accordance with the Employee Discipline Policy. Certain violations may also result in civil or criminal liability.`,
    effectiveDate: '2021-01-01',
    reviewDate: '2024-01-01',
    version: '3.0',
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'policy-021',
    title: 'Conflict of Interest Policy',
    policyNumber: 'HRM-105',
    category: 'Ethics & Values',
    summary:
      'Defines conflicts of interest and provides guidance on identifying, disclosing, and managing conflicts in the municipal workplace.',
    content: `1. PURPOSE AND SCOPE

This policy defines conflicts of interest for City of Brampton employees and establishes procedures for identifying, disclosing, and managing actual, perceived, and potential conflicts of interest. It applies to all City employees.

2. POLICY STATEMENT

City of Brampton employees are expected to perform their duties in the public interest and to avoid situations where their private interests could conflict with their public duties. Even the perception of a conflict of interest can undermine public confidence in the City. Employees must take proactive steps to identify and disclose potential conflicts.

3. DEFINITION OF CONFLICT OF INTEREST

A conflict of interest exists when an employee's private interests (financial, personal, or otherwise) could improperly influence, or could be perceived to improperly influence, their judgment, actions, or decisions in the performance of their public duties. Conflicts may be actual (a conflict currently exists), perceived (a reasonable person could conclude a conflict exists), or potential (circumstances could develop into an actual conflict).

4. COMMON CONFLICT SITUATIONS

Common situations that may give rise to a conflict of interest include: outside employment or business interests related to the City's operations, participation in decisions that affect a family member, friend, or business associate, ownership of or financial interest in a company that does business with the City, accepting gifts, hospitality, or other benefits from vendors or contractors, and using confidential information for personal advantage.

5. DISCLOSURE REQUIREMENTS

Employees must disclose any actual, perceived, or potential conflict of interest to their supervisor and Human Resources as soon as they become aware of it. Disclosures must be made in writing using the Conflict of Interest Disclosure Form. Human Resources will review the disclosure and determine appropriate measures, which may include removal from a decision-making process, divestiture of a financial interest, cessation of outside employment, or other measures as appropriate.

6. ANNUAL DECLARATIONS

Employees in management and senior positions, as well as employees in procurement, finance, and planning roles, are required to complete an annual Conflict of Interest Declaration, even if no conflicts exist. This declaration is reviewed by Human Resources and the employee's department head.`,
    effectiveDate: '2021-01-01',
    reviewDate: '2024-01-01',
    version: '2.0',
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'policy-022',
    title: 'Gender Identity & Gender Expression Protocol',
    policyNumber: 'HRM-130',
    category: 'Ethics & Values',
    summary:
      'Establishes guidelines for supporting employees who are transitioning and ensuring an inclusive workplace for all gender identities.',
    content: `1. PURPOSE AND SCOPE

This protocol establishes guidelines for supporting employees who are transgender, non-binary, or gender diverse, including employees who are transitioning. It applies to all City of Brampton employees and all aspects of the employment relationship.

2. POLICY STATEMENT

The City of Brampton is committed to creating an inclusive workplace where all employees are treated with dignity and respect, regardless of their gender identity or gender expression. The City complies with the Ontario Human Rights Code, which prohibits discrimination on the basis of gender identity and gender expression. This protocol provides practical guidance for employees, managers, and Human Resources.

3. KEY PRINCIPLES

a) Self-Identification: An employee's gender identity is determined by the individual. No medical documentation or proof of transition is required.
b) Confidentiality: Information about an employee's gender identity, gender expression, or transition is personal and confidential. This information must not be shared without the employee's explicit consent, except as required for benefit administration or legal compliance.
c) Names and Pronouns: All employees are to be addressed by their chosen name and pronouns. Persistent and deliberate misgendering or use of a former name (deadnaming) constitutes harassment.

4. TRANSITION SUPPORT

When an employee informs their manager or Human Resources of their intention to transition, the City will develop a Workplace Transition Plan in collaboration with the employee. The plan may address the employee's preferred timeline for social transition at work, communications to colleagues (led by the employee), updates to personnel records, name badges, email, and identification, access to appropriate washroom and change room facilities, time off for medical appointments related to transition, and any accommodation needs.

5. FACILITIES

Employees may use the washroom and change room facilities that correspond to their gender identity. The City will also maintain gender-neutral washroom facilities where possible for any employee who prefers them.

6. DRESS CODE

Employees are expected to adhere to the City's dress code standards applicable to their role. These standards are applied equally regardless of gender identity or expression.`,
    effectiveDate: '2022-06-01',
    reviewDate: '2025-06-01',
    version: '1.0',
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'policy-023',
    title: 'Respectful Workplace Policy',
    policyNumber: 'HRM-150',
    category: 'Ethics & Values',
    summary:
      'Prohibits workplace harassment, discrimination, and bullying and establishes complaint and investigation procedures.',
    content: `1. PURPOSE AND SCOPE

This policy establishes the City of Brampton's commitment to a respectful, inclusive, and harassment-free workplace. It prohibits workplace harassment, sexual harassment, discrimination, and bullying as defined under the Ontario Human Rights Code and the Occupational Health and Safety Act. It applies to all employees, volunteers, contractors, and elected officials in all City workplaces and work-related activities.

2. POLICY STATEMENT

Every person at the City of Brampton has the right to a workplace free from harassment, discrimination, and bullying. The City takes all allegations of disrespectful behaviour seriously and will address them promptly through the complaint and investigation process outlined in this policy. Both formal complaints and informal concerns will be addressed.

3. DEFINITIONS

Harassment: Engaging in a course of vexatious comment or conduct against a worker in a workplace that is known or ought reasonably to be known to be unwelcome (OHSA definition). This includes but is not limited to verbal abuse, threats, intimidation, humiliation, and offensive jokes or pranks.

Sexual Harassment: Engaging in a course of vexatious comment or conduct of a sexual nature, or making a sexual solicitation or advance where the person making the solicitation or advance is in a position to confer or deny a benefit.

Discrimination: Unequal or differential treatment based on a ground protected under the Ontario Human Rights Code (race, ancestry, place of origin, colour, ethnic origin, citizenship, creed, sex, sexual orientation, gender identity, gender expression, age, record of offences, marital status, family status, or disability).

4. COMPLAINT PROCESS

a) Informal Resolution: Employees may attempt to resolve concerns informally through direct discussion or with the assistance of a supervisor or Human Resources. Informal resolution is encouraged but not required before filing a formal complaint.

b) Formal Complaint: Employees may file a written complaint with Human Resources within one (1) year of the last alleged incident. The complaint must include the nature of the allegation, the identity of the respondent, the dates and details of the incidents, the names of any witnesses, and the resolution sought.

c) Investigation: Human Resources will acknowledge receipt of the complaint within three (3) business days and initiate an investigation within ten (10) business days. Investigations will be conducted by a trained investigator (internal or external) in a manner that is thorough, impartial, and procedurally fair. Both the complainant and respondent have the right to be informed of the allegations and to provide a response.

d) Findings and Outcome: Upon completion of the investigation, both parties will be informed of the findings and any corrective actions. Disciplinary action, where warranted, will be imposed in accordance with the Employee Discipline Policy.

5. PROTECTION FROM REPRISAL

No person shall retaliate or threaten retaliation against an employee who makes a complaint, participates in an investigation, or exercises any right under this policy. Acts of reprisal are a serious violation of this policy and will be subject to disciplinary action.`,
    effectiveDate: '2022-01-01',
    reviewDate: '2025-01-01',
    version: '3.0',
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },

  // ---------------------------------------------------------------------------
  // RECRUITMENT & RETENTION
  // ---------------------------------------------------------------------------
  {
    id: 'policy-024',
    title: 'Flexible Work Administrative Directive',
    policyNumber: 'HRM-180',
    category: 'Recruitment & Retention',
    summary:
      'Establishes the framework for flexible work arrangements including remote work, compressed schedules, and flex-time.',
    content: `1. PURPOSE AND SCOPE

This administrative directive establishes the framework for flexible work arrangements at the City of Brampton. It applies to all regular full-time and part-time employees whose job duties and operational requirements allow for flexibility in work location, schedule, or both.

2. POLICY STATEMENT

The City of Brampton recognizes that flexible work arrangements can enhance employee well-being, improve retention, reduce commuting and environmental impact, and maintain or improve productivity. Flexible work is a privilege, not an entitlement, and is subject to operational requirements and departmental approval.

3. TYPES OF FLEXIBLE WORK ARRANGEMENTS

a) Remote Work (Telework): Working from an approved location outside the City workplace for part or all of the work week. Eligible employees may work remotely up to two (2) days per week, or more with department head approval.

b) Compressed Work Week: Working the standard weekly hours in fewer days (e.g., four 10-hour days instead of five 8-hour days), subject to the ESA daily and weekly maximum hours provisions.

c) Flex-Time: Varying start and end times within the approved flex-time window (7:00 a.m. to 6:00 p.m.), while maintaining core hours availability (10:00 a.m. to 3:00 p.m.) and completing full daily hours.

d) Job Sharing: Two employees sharing the responsibilities of one full-time position, with each working a part-time schedule.

4. ELIGIBILITY AND APPROVAL

Not all positions are suitable for all types of flexible work. Eligibility depends on the nature of the work, the need for in-person interaction with the public or colleagues, equipment and technology requirements, and the employee's demonstrated ability to work independently and meet performance standards.

Requests for flexible work must be submitted to the employee's supervisor using the Flexible Work Request Form. The supervisor will assess the request in consultation with the department head and respond within ten (10) business days.

5. REMOTE WORK REQUIREMENTS

Employees approved for remote work must maintain an appropriate and safe home workspace, ensure reliable internet connectivity, be available and responsive during scheduled working hours, protect the confidentiality and security of City information and assets, and comply with all City policies and the City's Acceptable Use of Technology Policy.

The City may provide equipment necessary for remote work, including a laptop computer and headset. Employees are responsible for their own internet service and home office furnishings.

6. REVIEW AND REVOCATION

Flexible work arrangements are reviewed annually or more frequently if circumstances change. Arrangements may be revoked at any time if operational requirements demand it, the employee's performance declines, or the terms of the arrangement are not being met. Reasonable notice will be provided before revocation.`,
    effectiveDate: '2022-09-01',
    reviewDate: '2025-09-01',
    version: '2.0',
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'policy-025',
    title: 'Recruiting & Retaining Top Talent',
    policyNumber: 'HRM-160',
    category: 'Recruitment & Retention',
    summary:
      'Establishes the City\'s approach to attracting, hiring, and retaining a diverse and skilled workforce through equitable recruitment practices.',
    content: `1. PURPOSE AND SCOPE

This policy establishes the City of Brampton's approach to recruiting and retaining a diverse, skilled, and engaged workforce. It applies to all recruitment activities across all City departments.

2. POLICY STATEMENT

The City of Brampton is committed to attracting and retaining the best talent to deliver excellent public services. The City's recruitment practices are fair, transparent, merit-based, and free from discrimination. The City actively seeks to build a workforce that reflects the diversity of the Brampton community.

3. RECRUITMENT PRINCIPLES

a) Merit-Based Selection: All hiring decisions are based on the candidate's qualifications, skills, experience, and demonstrated ability to perform the essential duties of the position.

b) Equity and Non-Discrimination: The City does not discriminate in recruitment on any ground prohibited by the Ontario Human Rights Code. The City takes proactive steps to remove barriers in the recruitment process and to reach diverse candidate pools.

c) Internal Mobility: The City encourages internal career development by posting positions internally before or concurrently with external postings. Internal candidates who meet the qualifications are given an opportunity to compete for the position.

d) Transparency: Job postings clearly communicate the qualifications, duties, salary range, and application requirements. Candidates are informed of the status of their application and provided feedback upon request.

4. RECRUITMENT PROCESS

The standard recruitment process includes: position review and approval, job posting (minimum ten business days for external postings), application screening, structured interview using a standardized rating tool, reference checks, conditional offer of employment (subject to background checks, where applicable), and onboarding.

5. RETENTION STRATEGIES

The City employs the following strategies to retain top talent: competitive compensation and benefits reviewed against market benchmarks, professional development and training opportunities, career pathing and internal promotion opportunities, flexible work arrangements, employee recognition programs, a respectful and inclusive workplace culture, and exit interviews to identify and address retention risks.

6. BACKGROUND AND REFERENCE CHECKS

All offers of employment are conditional upon successful completion of reference checks. Certain positions may also require a criminal record check, vulnerable sector check, driver's abstract, or professional credential verification, as appropriate to the role.`,
    effectiveDate: '2023-01-01',
    reviewDate: '2025-01-01',
    version: '2.0',
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },

  // ---------------------------------------------------------------------------
  // WORKPLACE SAFETY
  // ---------------------------------------------------------------------------
  {
    id: 'policy-026',
    title: 'Occupational Health & Safety Policy',
    policyNumber: 'HRM-110',
    category: 'Workplace Safety',
    summary:
      'Establishes the City\'s commitment to providing a safe and healthy workplace in compliance with the Ontario Occupational Health and Safety Act.',
    content: `1. PURPOSE AND SCOPE

This policy establishes the City of Brampton's commitment to occupational health and safety and outlines the responsibilities of all workplace parties under the Ontario Occupational Health and Safety Act (OHSA). It applies to all City employees, contractors, volunteers, and visitors to City workplaces.

2. POLICY STATEMENT

The City of Brampton is committed to providing a safe and healthy workplace for all workers. The City will take every reasonable precaution to protect workers from workplace hazards and will comply with all applicable health and safety legislation, including the OHSA and its regulations. Health and safety is a shared responsibility that requires the active participation of all workplace parties.

3. EMPLOYER RESPONSIBILITIES

The City of Brampton, as the employer, will: ensure that equipment, materials, and protective devices are maintained in good condition, provide information, instruction, and supervision to protect the health and safety of workers, appoint competent supervisors who are familiar with the OHSA and applicable regulations, establish and maintain a health and safety program, cooperate with the Joint Health and Safety Committee (JHSC) and respond to recommendations, report and investigate workplace incidents and near-misses, and take every precaution reasonable in the circumstances for the protection of workers.

4. WORKER RESPONSIBILITIES

All workers have a responsibility to: work in compliance with the OHSA and applicable regulations, use the protective equipment and devices required, report workplace hazards and contraventions of the Act to their supervisor, report any workplace injury or illness to their supervisor immediately, and not engage in any act that could endanger themselves or others.

5. RIGHT TO REFUSE UNSAFE WORK

Workers have the right to refuse work that they have reason to believe is dangerous to their health or safety, or to the health and safety of another worker, in accordance with Section 43 of the OHSA. The refusal process must be followed as outlined in the Act, and no worker will be penalized for exercising this right in good faith.

6. JOINT HEALTH AND SAFETY COMMITTEE

The City maintains Joint Health and Safety Committees as required by the OHSA. The JHSC conducts regular workplace inspections, reviews incident reports, makes recommendations to management for improving health and safety, and participates in investigations of critical injuries and fatalities.

7. INCIDENT REPORTING

All workplace injuries, illnesses, near-misses, and hazardous conditions must be reported immediately to the employee's supervisor. The supervisor must complete an incident report within twenty-four (24) hours. Critical injuries and fatalities are reported to the Ministry of Labour, Immigration, Training and Skills Development and the JHSC in accordance with the OHSA and Regulation 834.`,
    effectiveDate: '2021-04-01',
    reviewDate: '2024-04-01',
    version: '4.0',
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'policy-027',
    title: 'Workplace Violence Prevention Policy',
    policyNumber: 'HRM-120',
    category: 'Workplace Safety',
    summary:
      'Establishes measures to protect employees from workplace violence, as required by the Ontario Occupational Health and Safety Act.',
    content: `1. PURPOSE AND SCOPE

This policy establishes the City of Brampton's commitment to preventing workplace violence and protecting all workers from the risk of workplace violence, as required by the Ontario Occupational Health and Safety Act (OHSA), as amended by Bill 168. It applies to all City employees, contractors, volunteers, and visitors to City workplaces.

2. POLICY STATEMENT

The City of Brampton has zero tolerance for workplace violence. The City is committed to protecting workers from workplace violence, responding promptly and effectively to incidents and threats, and providing support to workers who have been affected by workplace violence.

3. DEFINITION OF WORKPLACE VIOLENCE

Workplace violence, as defined by the OHSA, means: the exercise of physical force by a person against a worker in a workplace that causes or could cause physical injury, an attempt to exercise physical force against a worker that could cause physical injury, or a statement or behaviour that is reasonable for a worker to interpret as a threat to exercise physical force that could cause physical injury.

Workplace violence also includes domestic violence that may follow an employee into the workplace.

4. RISK ASSESSMENT

The City conducts workplace violence risk assessments for all City facilities and operations, with particular attention to workplaces where employees interact with the public, handle cash, work alone or at night, or work in enforcement or emergency response roles. Risk assessments are reviewed annually and whenever a significant change occurs in the workplace.

5. MEASURES AND PROCEDURES

Based on the risk assessment, the City implements appropriate measures to control identified risks, which may include physical security measures (locks, barriers, lighting, cameras), staffing levels and work schedules to reduce lone worker situations, worker training on violence prevention and de-escalation, communication procedures for summoning immediate assistance, and procedures for investigating incidents and threats.

6. REPORTING AND INVESTIGATION

All incidents, complaints, and threats of workplace violence must be reported immediately to the employee's supervisor and Security Services. The City will investigate all reports promptly and thoroughly. Workers who report violence or threats in good faith are protected from reprisal.

7. DOMESTIC VIOLENCE

If the City becomes aware that domestic violence is likely to expose a worker to physical injury in the workplace, the City will take every precaution reasonable in the circumstances for the protection of the worker. Employees who are experiencing domestic violence are encouraged to contact Human Resources or the Employee Assistance Program for confidential support.

8. SUPPORT FOR AFFECTED WORKERS

Workers who are affected by workplace violence will be provided with appropriate support, including access to the Employee Assistance Program, time off for medical treatment and recovery, and assistance with workplace safety planning.`,
    effectiveDate: '2021-04-01',
    reviewDate: '2024-04-01',
    version: '3.5',
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },

  // ---------------------------------------------------------------------------
  // ADDITIONAL POLICIES
  // ---------------------------------------------------------------------------
  {
    id: 'policy-028',
    title: 'Sick Leave Policy',
    policyNumber: 'HRM-255',
    category: 'Employee Leaves',
    summary:
      'Establishes sick leave entitlements and procedures for reporting illness-related absences.',
    content: `1. PURPOSE AND SCOPE

This policy establishes sick leave entitlements and procedures for City of Brampton employees. It applies to all regular full-time and part-time employees. Sick leave provisions for unionized employees are governed by the applicable collective agreement.

2. POLICY STATEMENT

The City provides paid sick leave to support employees during periods of illness, injury, or medical appointments. Employees are expected to use sick leave responsibly and in accordance with this policy. The City supports employees in managing their health and returning to regular attendance.

3. ENTITLEMENTS

Full-time employees accrue sick leave at a rate of one and one-half (1.5) days per month of active service, to a maximum accumulation of one hundred and twenty (120) days. Part-time employees accrue sick leave on a prorated basis. New employees begin accruing sick leave from their first day of employment.

Sick leave may be used for personal illness or injury, medical, dental, or optometric appointments that cannot be scheduled outside working hours, and quarantine or isolation required by a public health authority.

4. REPORTING ABSENCES

Employees must notify their supervisor of a sick leave absence as early as possible and no later than one (1) hour before the start of their scheduled shift, or as soon as circumstances permit in the case of an emergency. The employee must indicate the expected duration of the absence and provide daily updates for absences of more than one (1) day.

5. MEDICAL DOCUMENTATION

The City may require a medical note from a qualified health care practitioner for absences of three (3) or more consecutive working days, where a pattern of absences suggests misuse, or to support a return-to-work or accommodation plan. The cost of the medical note is borne by the employee.

6. SHORT-TERM AND LONG-TERM DISABILITY

Employees who exhaust their accumulated sick leave may apply for short-term disability benefits through the City's group benefits plan. Long-term disability coverage is available for employees whose disability extends beyond the short-term disability waiting period, subject to the terms of the long-term disability plan.`,
    effectiveDate: '2021-01-01',
    reviewDate: '2024-01-01',
    version: '2.5',
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'policy-029',
    title: 'Employee Recognition Program',
    policyNumber: 'HRM-170',
    category: 'Employee Relations',
    summary:
      'Establishes the City\'s formal and informal programs for recognizing employee contributions and service milestones.',
    content: `1. PURPOSE AND SCOPE

This policy establishes the City of Brampton's employee recognition programs to celebrate employee achievements, service milestones, and contributions to the organization. It applies to all regular City employees.

2. POLICY STATEMENT

The City of Brampton values its employees and recognizes that acknowledging their contributions is essential to maintaining a motivated and engaged workforce. The City supports both formal and informal recognition to reinforce behaviours aligned with the City's values and strategic objectives.

3. FORMAL RECOGNITION PROGRAMS

a) Service Awards: Employees are recognized at milestone years of service (5, 10, 15, 20, 25, 30, 35, and 40 years). Employees receive a service pin and a gift commensurate with their years of service. The annual Service Awards Ceremony is hosted by the CAO.

b) Employee of the Year: Each department may nominate one employee annually who has demonstrated exceptional performance, innovation, or customer service. Winners are selected by a committee and recognized at the annual Employee Appreciation Event.

c) Team Achievement Award: Recognizes teams that have achieved outstanding results on a project or initiative that advances the City's strategic priorities.

d) CAO Award of Excellence: The City's highest employee recognition, awarded by the CAO to an individual who has made an extraordinary contribution to the organization.

4. INFORMAL RECOGNITION

Managers and supervisors are encouraged to practice informal recognition regularly, including verbal appreciation and thank-you notes, peer recognition through the City's recognition platform, small tokens of appreciation within the departmental recognition budget (maximum $50 per instance), and sharing successes at team meetings and in internal communications.

5. BUDGET AND ADMINISTRATION

Each department is allocated an annual recognition budget managed by the department head. Human Resources administers the corporate recognition programs and maintains records of awards and service milestones.`,
    effectiveDate: '2022-03-01',
    reviewDate: '2025-03-01',
    version: '1.5',
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'policy-030',
    title: 'Acceptable Use of Technology',
    policyNumber: 'HRM-190',
    category: 'Ethics & Values',
    summary:
      'Governs the acceptable use of City-provided technology, email, internet, and social media by employees.',
    content: `1. PURPOSE AND SCOPE

This policy governs the acceptable use of City of Brampton technology resources, including computers, mobile devices, email, internet, software, and social media. It applies to all City employees, contractors, volunteers, and any person authorized to use City technology resources.

2. POLICY STATEMENT

The City provides technology resources to support employees in performing their duties. These resources are City property and are to be used primarily for City business. Limited personal use is permitted provided it does not interfere with job duties, consume significant resources, or violate any City policy.

3. ACCEPTABLE USE

Employees may use City technology for: performing assigned job duties and City business, professional development and training, limited personal use during breaks or outside of working hours (e.g., personal email, news), and participation in approved social media activities on behalf of the City.

4. PROHIBITED USE

Employees must not use City technology for: illegal activities, accessing, storing, or distributing offensive, obscene, or harassing material, unauthorized access to systems or data, operating a personal business or for financial gain, excessive personal use that impacts productivity or network performance, circumventing security controls, downloading unauthorized software, or any activity that could expose the City's networks to security risks.

5. MONITORING AND PRIVACY

Employees should have no expectation of privacy when using City technology resources. The City reserves the right to monitor, access, and disclose the contents of email, internet activity, files, and any data stored on or transmitted through City systems, in accordance with MFIPPA and other applicable legislation. Monitoring may be conducted to ensure compliance with this policy, to investigate suspected violations, or to respond to legal or regulatory requirements.

6. SOCIAL MEDIA

Employees who use personal social media accounts must not represent their personal views as those of the City, disclose confidential City information, make disparaging remarks about the City, its employees, or Council members, or engage in conduct that would violate the Employee Code of Conduct or the Respectful Workplace Policy.

7. DATA PROTECTION

Employees are responsible for safeguarding City data and information, including using strong passwords and multi-factor authentication, locking devices when unattended, encrypting sensitive data when transmitting electronically, reporting lost or stolen devices immediately to IT Services, and following the City's information security protocols and data classification guidelines.`,
    effectiveDate: '2023-04-01',
    reviewDate: '2025-04-01',
    version: '2.0',
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'policy-031',
    title: 'Return to Work Policy',
    policyNumber: 'HRM-270',
    category: 'Employee Relations',
    summary:
      'Establishes the City\'s early and safe return-to-work program for employees recovering from workplace or non-workplace illness or injury.',
    content: `1. PURPOSE AND SCOPE

This policy establishes the City of Brampton's early and safe return-to-work (RTW) program for employees who have been absent due to workplace or non-workplace injury or illness. It applies to all regular full-time and part-time employees.

2. POLICY STATEMENT

The City of Brampton is committed to supporting employees in their safe and timely return to work following illness or injury. The City's RTW program is based on the principles that early return to meaningful work promotes recovery, that accommodation is provided to the point of undue hardship, and that return-to-work planning involves collaboration between the employee, the supervisor, Human Resources, and health care providers.

3. ROLES AND RESPONSIBILITIES

The employee is responsible for reporting their injury or illness promptly, providing medical documentation supporting their functional abilities and limitations, participating actively in the RTW process, and accepting suitable modified or alternate work.

The supervisor is responsible for maintaining contact with the absent employee, identifying suitable modified or alternate work within the department, monitoring the employee's progress upon return, and ensuring the work environment supports the RTW plan.

Human Resources is responsible for coordinating the RTW process, communicating with the employee's health care provider (with consent), developing the RTW plan in collaboration with all parties, and ensuring compliance with the WSIB Workplace Safety and Insurance Act and the Ontario Human Rights Code.

4. MODIFIED WORK AND ACCOMMODATION

Where an employee is unable to perform the full duties of their regular position, the City will explore modified work options, which may include changes to duties, hours, workstation, or equipment. If suitable modified work is not available within the employee's department, the City will explore opportunities in other departments. Accommodation is provided to the point of undue hardship.

5. WORKPLACE SAFETY AND INSURANCE BOARD (WSIB)

For workplace injuries and illnesses, the City will comply with all WSIB reporting and return-to-work obligations, including the duty to cooperate and the duty to re-employ under the Workplace Safety and Insurance Act. The City's RTW Coordinator works with the WSIB to facilitate timely and appropriate return-to-work outcomes.`,
    effectiveDate: '2021-06-01',
    reviewDate: '2024-06-01',
    version: '2.0',
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'policy-032',
    title: 'Employee Assistance Program (EAP)',
    policyNumber: 'HRM-280',
    category: 'Employee Relations',
    summary:
      'Describes the City\'s confidential Employee Assistance Program providing counselling and support services to employees and their families.',
    content: `1. PURPOSE AND SCOPE

This policy describes the City of Brampton's Employee Assistance Program (EAP), a confidential counselling and support service available to all City employees and their eligible dependents. The EAP is a key component of the City's commitment to employee well-being.

2. POLICY STATEMENT

The City of Brampton recognizes that personal, family, and work-related challenges can affect an employee's health, well-being, and job performance. The EAP provides professional, confidential support to help employees and their families address these challenges.

3. SERVICES

The EAP provides short-term counselling and referral services for a range of issues, including: stress and anxiety, depression and mental health concerns, relationship and family issues, substance use and addictions, grief and bereavement, financial difficulties, legal concerns, work-related conflicts, and elder and childcare challenges.

Employees are entitled to a minimum of six (6) confidential counselling sessions per issue per year at no cost. Additional sessions may be approved based on clinical need.

4. CONFIDENTIALITY

All EAP services are strictly confidential. The EAP provider does not disclose personal information to the City, including whether an employee has used the service, without the employee's written consent. The only exceptions are where there is a risk of harm to the employee or others, as required by law, or where the employee provides written authorization.

5. ACCESSING THE EAP

Employees may self-refer to the EAP by contacting the provider's toll-free number, available 24 hours a day, 7 days a week. Supervisors may also recommend the EAP to employees as a supportive resource, but cannot require an employee to use the service. Supervisors should not attempt to diagnose or counsel employees but should focus on observed workplace performance and behaviour.

6. MANAGEMENT REFERRALS

In cases where an employee's performance or conduct is affected by personal issues, a supervisor may make a formal management referral to the EAP in consultation with Human Resources. A management referral is a recommendation, not a requirement, and does not override the employee's right to confidentiality.`,
    effectiveDate: '2020-01-01',
    reviewDate: '2023-01-01',
    version: '1.5',
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'policy-033',
    title: 'Training & Professional Development Policy',
    policyNumber: 'HRM-400',
    category: 'Recruitment & Retention',
    summary:
      'Establishes the framework for employee training, professional development, and educational assistance at the City of Brampton.',
    content: `1. PURPOSE AND SCOPE

This policy establishes the City of Brampton's framework for employee training and professional development. It applies to all regular full-time and part-time employees.

2. POLICY STATEMENT

The City of Brampton is committed to the continuous learning and professional development of its workforce. Investment in employee development supports service excellence, organizational effectiveness, employee engagement, and succession planning. The City provides training and development opportunities that align with organizational goals, operational requirements, and individual career aspirations.

3. MANDATORY TRAINING

All employees are required to complete mandatory compliance training as assigned by Human Resources. Mandatory training includes AODA, workplace violence and harassment prevention, WHMIS (where applicable), occupational health and safety, privacy and MFIPPA, cybersecurity awareness, and such other training as may be required by legislation or City policy. Mandatory training must be completed within thirty (30) days of assignment or hire, and refreshed according to the schedule established by Human Resources.

4. PROFESSIONAL DEVELOPMENT

Employees and their supervisors are encouraged to identify professional development goals as part of the annual performance management process. Professional development may include internal training courses and workshops, external seminars and conferences, online learning through the City's e-learning platform, mentoring and coaching, job shadowing and stretch assignments, and professional association memberships.

5. EDUCATIONAL ASSISTANCE

The City provides educational assistance to eligible employees pursuing job-related post-secondary education. Employees who have completed one (1) year of continuous service may apply for reimbursement of tuition and required textbooks up to a maximum of three thousand dollars ($3,000) per calendar year. The program must be directly related to the employee's current role or a planned career path within the City, and the employee must receive a grade of "B" or equivalent or higher to qualify for reimbursement. Approval must be obtained from the department head and Human Resources before enrollment.

6. TRAINING RECORDS

Human Resources maintains a record of all employee training and development activities in the City's learning management system. Employees are responsible for providing documentation of externally completed training for inclusion in their record. Training records are used for compliance reporting, skills gap analysis, and workforce planning.`,
    effectiveDate: '2022-01-01',
    reviewDate: '2025-01-01',
    version: '2.0',
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'policy-034',
    title: 'Whistleblower Protection Policy',
    policyNumber: 'HRM-115',
    category: 'Ethics & Values',
    summary:
      'Protects employees who report wrongdoing in good faith and establishes a confidential reporting mechanism.',
    content: `1. PURPOSE AND SCOPE

This policy provides protection for City of Brampton employees who report, in good faith, suspected wrongdoing within the organization. It establishes a confidential reporting mechanism and prohibits retaliation against whistleblowers. It applies to all City employees.

2. POLICY STATEMENT

The City of Brampton is committed to the highest standards of ethical conduct and accountability. The City encourages employees to report suspected wrongdoing without fear of reprisal. The City will investigate all reports promptly, thoroughly, and confidentially.

3. REPORTABLE WRONGDOING

This policy covers reports of: violations of federal, provincial, or municipal law, misuse or misappropriation of City funds or assets, fraud, theft, or corruption, gross mismanagement or waste, actions that create a danger to public health or safety, violations of City policies, and attempts to conceal any of the above.

4. REPORTING MECHANISM

Employees may report suspected wrongdoing through any of the following channels: their immediate supervisor or next-level manager, Human Resources, the City's Integrity Commissioner, or the City's confidential and anonymous reporting hotline operated by an independent third party.

Reports should include as much detail as possible, including what occurred, when and where, who was involved, and any evidence or documentation.

5. INVESTIGATION

All reports of wrongdoing are taken seriously and will be investigated promptly. Investigations will be conducted by qualified personnel (internal or external), with due regard for procedural fairness, confidentiality, and the rights of all parties involved.

6. PROTECTION FROM REPRISAL

No employee shall be subject to demotion, suspension, termination, harassment, or other adverse action for making a report in good faith under this policy. Any act of retaliation constitutes serious misconduct and will result in disciplinary action up to and including termination. Employees who believe they have been subjected to reprisal may file a complaint with Human Resources or the Integrity Commissioner.

7. ABUSE OF POLICY

This policy is not intended to protect employees who make reports that are knowingly false or malicious. Employees who abuse this policy may be subject to disciplinary action.`,
    effectiveDate: '2022-07-01',
    reviewDate: '2025-07-01',
    version: '1.0',
    isActive: true,
    createdAt: now,
    updatedAt: now,
  },
];
