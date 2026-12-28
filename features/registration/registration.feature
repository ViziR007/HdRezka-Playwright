@registration
Feature: Registration
  The registration request is intercepted, so these scenarios never create an account

  Background:
    Given user opens registration page

  @smoke
  Scenario: Form sends the data the user entered
    When user fills in registration form with valid data
    And user accepts service rules
    And user submits registration form
    Then registration request contains the entered data

  Scenario: Form is not sent without accepting the rules
    When user fills in registration form with valid data
    And user submits registration form
    Then registration request is not sent

  Scenario: Invalid email shows an error
    When user enters email "not-an-email"
    Then email error is "Неверный формат email. Например, name@example.com"

  Scenario Outline: Password "<password>" does not meet the rule "<rule>"
    When user enters password "<password>"
    Then password rule "<rule>" is not met

    Examples:
      | password     | rule                       |
      | Aa1!         | Минимум 8 символов         |
      | lowercase1!  | Строчные и заглавные буквы |
      | NoDigits!    | Цифра                      |
      | NoSpecial123 | Спецсимвол                 |
