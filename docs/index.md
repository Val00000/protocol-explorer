---
hide:
  - navigation
  - toc
  - footer
---

<section class="explorer-hero" markdown="1">
<div class="hero-copy" markdown="1">

# Энциклопедия сетевых протоколов

От первого кадра Wi-Fi до ответа веб-сервера. Изучайте обмен по шагам, разбирайте пакеты и прослеживайте связи между протоколами.

<div class="hero-actions" markdown="1">

[Начать с основ](introduction/index.md){ .hero-button .hero-primary }
[Открыть карту](relationships/map.md){ .hero-button .hero-secondary }

</div>
</div>

<div class="hero-visual" markdown="1">

![Схема маршрута пакета от клиента через шлюз к серверу с отдельным запросом к DNS](assets/diagrams/hero-network.svg)

</div>
</section>

<div class="explorer-stats" aria-label="Объём энциклопедии">
  <div><strong>39</strong><span>протоколов и технологий</span></div>
  <div><strong>3</strong><span>категории</span></div>
  <div><strong>7</strong><span>уровней модели OSI</span></div>
</div>

## Каталог протоколов

<div class="category-grid" markdown="1">
<article class="category-card fundamentals" markdown="1">
<span class="category-symbol" aria-hidden="true">◎</span>

### [Основы](fundamentals/index.md)

Кадры, адреса, маршруты и транспорт. Начните с Ethernet, IP, TCP и UDP.

**11 уроков**

</article>
<article class="category-card applications" markdown="1">
<span class="category-symbol" aria-hidden="true">◇</span>

### [Приложения](applications/index.md)

Веб, DNS, почта, файлы и мультимедиа. Проследите обмен между сервисами.

**19 уроков**

</article>
<article class="category-card security" markdown="1">
<span class="category-symbol" aria-hidden="true">⬡</span>

### [Безопасность](security/index.md)

TLS, защищённый DNS, Wi-Fi и VPN. Найдите, где заканчивается защита.

**9 уроков**

</article>
</div>

<section class="learning-panel" markdown="1">
<div markdown="1">

## Как устроен интернет

Открытие одной страницы может задействовать несколько независимых механизмов. DNS находит адрес, IP направляет пакеты, TLS защищает обмен, а HTTP описывает запрос и ответ.

[Разобрать загрузку страницы](scenarios/index.md#open-web)

</div>
<ol class="flow-example" aria-label="Этапы открытия веб-страницы">
  <li><b>DNS</b><span>Найти адрес</span></li>
  <li><b>IP</b><span>Доставить пакеты</span></li>
  <li><b>TLS</b><span>Защитить обмен</span></li>
  <li><b>HTTP</b><span>Получить ресурс</span></li>
</ol>
</section>

## Маршрут изучения

1. Освойте [модели OSI и TCP/IP](introduction/index.md) и разберите инкапсуляцию.
2. Проследите несколько зависимостей на [карте протоколов](relationships/map.md) и сопоставьте уровни в [обзорных схемах](relationships/index.md).
3. Выберите задачу в [практических сценариях](scenarios/index.md), а затем проверьте себя в [самопроверке](quiz.md).

## Практические сценарии

<div class="scenario-grid" markdown="1">
<article markdown="1">

### [Подключить устройство](scenarios/index.md#join-lan)

Wi-Fi, WPA3 и DHCP от обнаружения точки доступа до получения IP-адреса.

</article>
<article markdown="1">

### [Доставить письмо](scenarios/index.md#mail)

DNS, SMTP и IMAP от отправки до чтения в почтовом клиенте.

</article>
<article markdown="1">

### [Проверить маршрут](scenarios/index.md#diagnostics)

IP и ICMP от эхо-запроса до определения сетевого перехода.

</article>
</div>

[Все сценарии](scenarios/index.md) · [Сравнения и сводная таблица](comparisons/index.md)

<div class="home-sources" markdown="1">

[Исходный Protocol Explorer](https://protocol-explorer-alpha.vercel.app/) · [Источники и стандарты](sources.md)<span id="home-repository" hidden> · <a>Репозиторий GitHub</a></span>

</div>
