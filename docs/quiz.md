# Самопроверка

Сформулируйте ответ своими словами и откройте объяснение.

<details markdown="1">
<summary>Что изменится в Ethernet-кадре, когда IP-пакет проходит через маршрутизатор?</summary>

На выходе создаётся новый кадр с MAC-адресами текущего интерфейса и следующего узла. TTL или Hop Limit вложенного IP-пакета уменьшается. [Как устроена инкапсуляция](introduction/index.md)

</details>

<details markdown="1">
<summary>Устройству нужен IP-адрес и адрес резолвера. Что здесь делает DHCP, а что DNS?</summary>

DHCP выдаёт конфигурацию, включая адрес резолвера. Когда конфигурация применяется, DNS помогает найти адрес нужного сервиса по имени. [Сценарий подключения](scenarios/index.md#join-lan)

</details>

<details markdown="1">
<summary>Браузер открывает HTTPS с HTTP/3. Что происходит с TCP, TLS и UDP?</summary>

HTTP/3 работает в потоках QUIC. QUIC использует UDP и рукопожатие TLS 1.3 для ключей. TCP в этом обмене не участвует. [Как работает QUIC](fundamentals/quic.md)

</details>

<details markdown="1">
<summary>Можно ли одновременно применять DoH и DNSSEC?</summary>

Да. DoH закрывает обмен между клиентом и резолвером, DNSSEC позволяет проверять подписи наборов DNS-записей. [DNSSEC](security/dnssec.md) · [DoH](security/doh.md)

</details>

<details markdown="1">
<summary>Что выбрать для чтения одной почты на телефоне и компьютере: SMTP, POP3 или IMAP?</summary>

IMAP синхронизирует папки и флаги на сервере. SMTP отвечает за отправку и доставку, POP3 обеспечивает скачивание писем. [Почтовый сценарий](scenarios/index.md#mail)

</details>

<details markdown="1">
<summary>Почему BGP оказался в «Основах», хотя использует TCP?</summary>

Категория указывает на роль в обучении: BGP помогает получить маршруты IP. В сетевом стеке его управляющие сообщения идут по TCP. [BGP](fundamentals/bgp.md) · [Уровни и связи](relationships/index.md)

</details>
