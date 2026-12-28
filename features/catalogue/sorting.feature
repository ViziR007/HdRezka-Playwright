@catalogue @sorting
Feature: Sorting
  As a viewer I want to switch from the newest titles to the popular ones

  @smoke
  Scenario Outline: Switching "<section>" from newest to popular changes the list
    Given user opens home page
    And user selects genre "Комедии" in section "<section>"
    And sorting "Последние поступления" is active
    And user remembers listed titles
    When user sorts titles by "Популярные"
    Then sorting "Популярные" is active
    And page path is "<path>"
    And page url has filter "popular"
    And listed titles differ from remembered ones

    Examples:
      | section     | path              |
      | Фильмы      | /films/comedy/    |
      | Сериалы     | /series/comedy/   |
      | Мультфильмы | /cartoons/comedy/ |
