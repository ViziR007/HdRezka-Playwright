@catalogue
Feature: Genre filter
  As a viewer I want to open a section and choose a genre
  so that I see only the titles that suit me

  @smoke
  Scenario Outline: Genre "<genre>" in section "<section>" shows matching titles
    Given user opens home page
    When user opens section "<section>"
    And user selects genre "<genre>" in section "<section>"
    Then page heading is "<heading>"
    And page path is "<path>"
    And every listed title has type "<type>"
    And first 3 listed titles have genre "<genre>" on their pages

    Examples:
      | section     | genre   | path              | type       | heading                                 |
      | Фильмы      | Комедии | /films/comedy/    | Фильм      | Смотреть фильмы комедии в HD онлайн      |
      | Сериалы     | Комедии | /series/comedy/   | Сериал     | Смотреть сериалы комедии в HD онлайн     |
      | Мультфильмы | Комедии | /cartoons/comedy/ | Мультфильм | Смотреть мультфильмы комедии в HD онлайн |
