# Карта протоколов

Выберите протокол, чтобы увидеть связи. Цвет и символ различают категории. Стрелка на обзорной схеме показывает зависимость или последовательность действий.

<div id="protocol-map"></div>

## Каталог по категориям

### ◎ Основы {#fundamentals}

- [QUIC](../fundamentals/quic.md)
- [TCP](../fundamentals/tcp.md)
- [UDP](../fundamentals/udp.md)
- [IP](../fundamentals/ip.md)
- [BGP](../fundamentals/bgp.md)
- [IPv6](../fundamentals/ipv6.md)
- [ICMP](../fundamentals/icmp.md)
- [IGMP](../fundamentals/igmp.md)
- [Ethernet](../fundamentals/ethernet.md)
- [PPPoE](../fundamentals/pppoe.md)
- [Wi-Fi](../fundamentals/wifi.md)

### ◇ Приложения {#applications}

- [HTTP](../applications/http.md)
- [WebSocket](../applications/websocket.md)
- [WebRTC](../applications/webrtc.md)
- [SIP](../applications/sip.md)
- [RTSP](../applications/rtsp.md)
- [RTMP](../applications/rtmp.md)
- [DNS](../applications/dns.md)
- [DHCP](../applications/dhcp.md)
- [NTP](../applications/ntp.md)
- [Captive Portal](../applications/portal.md)
- [SMTP](../applications/smtp.md)
- [POP3](../applications/pop3.md)
- [IMAP](../applications/imap.md)
- [FTP](../applications/ftp.md)
- [SMB](../applications/smb.md)
- [HTTP Proxy](../applications/proxy.md)
- [SOCKS5](../applications/socks.md)
- [Reverse Proxy](../applications/reverse.md)
- [Modbus](../applications/modbus.md)

### ⬡ Безопасность {#security}

- [HTTPS](../security/https.md)
- [DNS over HTTPS](../security/doh.md)
- [DNSSEC](../security/dnssec.md)
- [WPA3](../security/wpa3.md)
- [RADIUS](../security/radius.md)
- [SSH](../security/ssh.md)
- [TLS/SSL](../security/tls.md)
- [WireGuard](../security/wireguard.md)
- [IPsec](../security/ipsec.md)

<script type="application/json" id="protocol-relationships">{"http": ["HTTP", "applications", [["https", "Защищает HTTP-обмен"], ["dns", "Разрешает имя веб-сервера"], ["tcp", "Несёт поток HTTP/1.1"], ["quic", "Транспорт HTTP/3"], ["websocket", "Может начать с HTTP Upgrade"]]], "https": ["HTTPS", "security", [["http", "Определяет семантику защищённых запросов"], ["tls", "Защищает соединение и подтверждает личность сервера"], ["quic", "Переносит HTTP/3"], ["doh", "Несёт DNS-запросы к резолверу"]]], "websocket": ["WebSocket", "applications", [["http", "HTTP/1.1 переносит Upgrade"], ["https", "wss использует защищённый канал"], ["tcp", "В классическом обмене переносит кадры"]]], "webrtc": ["WebRTC", "applications", [["sip", "Альтернативная организация сигнализации звонка"], ["udp", "Типичный транспорт медиа"], ["tls", "DTLS адаптирует защиту к датаграммам"]]], "sip": ["SIP", "applications", [["webrtc", "Использует иной набор механизмов сигнализации и установки пути"], ["udp", "Может переносить RTP и SIP"], ["rtsp", "Разделяет управление сеансом и медиа, как SIP"]]], "rtsp": ["RTSP", "applications", [["rtmp", "Сценарий загрузки трансляции к платформе"], ["udp", "Один из транспортов RTP"], ["tcp", "Переносит RTSP в уроке"]]], "rtmp": ["RTMP", "applications", [["rtsp", "Клиент управляет потоком с камеры, у RTMP другая типичная роль"], ["tcp", "Несёт RTMP chunks"], ["tls", "Защищает RTMPS"]]], "quic": ["QUIC", "fundamentals", [["udp", "UDP переносит QUIC-пакеты"], ["tls", "TLS 1.3 обеспечивает обмен ключами через CRYPTO без слоя TLS records"], ["http", "HTTP/3 сопоставляет HTTP с QUIC"]]], "tcp": ["TCP", "fundamentals", [["udp", "Альтернатива без упорядоченного потока"], ["http", "HTTP/1.1 передаёт запросы и ответы через TCP"], ["tls", "TLS часто защищает поток TCP"]]], "udp": ["UDP", "fundamentals", [["tcp", "TCP собирает надёжный поток"], ["quic", "QUIC добавляет потоки поверх UDP"], ["webrtc", "Веб-звонок обычно передаёт медиапакеты через UDP"]]], "ip": ["IP", "fundamentals", [["ipv6", "IPv6 реализует адресацию и пересылку с другим заголовком"], ["ethernet", "Кадр несёт IPv4 на отдельном канале"], ["icmp", "Сообщает об ошибках пересылки"]]], "bgp": ["BGP", "fundamentals", [["tcp", "Соседство обменивается сообщениями поверх TCP"], ["ip", "Выбранные маршруты используются для пересылки IP-пакетов"]]], "ipv6": ["IPv6", "fundamentals", [["ip", "Сопоставление полей IPv4 и IPv6"], ["icmp", "ICMPv6 включает сообщения Neighbor Discovery"], ["dhcp", "DHCPv4 выдаёт параметры по другой процедуре"]]], "dns": ["DNS", "applications", [["doh", "HTTPS защищает канал до резолвера"], ["dnssec", "Подписанные записи позволяют проверить данные"], ["http", "Для запроса веб-ресурса обычно нужен адрес"]]], "doh": ["DNS over HTTPS", "security", [["dns", "Полезная нагрузка остаётся DNS-сообщением"], ["https", "Создаёт защищённый канал"], ["dnssec", "Независимо подтверждает подлинность DNS-данных"]]], "dnssec": ["DNSSEC", "security", [["dns", "DNSSEC расширяет набор DNS-записей"], ["doh", "Шифрует канал до резолвера, поэтому может использоваться вместе с DNSSEC"]]], "dhcp": ["DHCP", "applications", [["ipv6", "SLAAC и DHCPv6 решают отдельные задачи"], ["dns", "Адрес DNS-сервера может приходить в опции DHCP"], ["wifi", "Подключение к каналу предшествует аренде адреса"]]], "icmp": ["ICMP", "fundamentals", [["ip", "IP переносит ICMP и задаёт TTL"], ["ipv6", "ICMPv6 обслуживает IPv6"], ["udp", "UDP-зонд может вызвать Port Unreachable"]]], "igmp": ["IGMP", "fundamentals", [["ip", "IGMP идёт внутри IPv4"], ["udp", "UDP может нести multicast-медиа"], ["ethernet", "На коммутаторе IGMP snooping ограничивает распространение кадров"]]], "ntp": ["NTP", "applications", [["udp", "Несёт NTP-запросы"], ["tls", "Сверка времени важна для срока действия сертификатов"]]], "ethernet": ["Ethernet", "fundamentals", [["ip", "IP-пакет переносится внутри кадра"], ["pppoe", "PPPoE переносит PPP по Ethernet"], ["wifi", "Другой способ доступа к локальному каналу"]]], "pppoe": ["PPPoE", "fundamentals", [["ethernet", "Несёт discovery и session кадры"], ["ip", "IPv4 передаётся после конфигурации IPCP"]]], "wifi": ["Wi-Fi", "fundamentals", [["wpa3", "Профиль с SAE для Personal"], ["radius", "Корпоративный доступ использует 802.1X и сервер AAA"], ["dhcp", "После подключения устройство получает параметры IPv4"]]], "wpa3": ["WPA3", "security", [["wifi", "На том же канале 802.11 показан отдельный профиль WPA2"], ["radius", "Механизм централизованного доступа применяется в Enterprise-профилях"]]], "radius": ["RADIUS", "security", [["wifi", "Предоставляет беспроводной канал"], ["tls", "Встроен в EAP-TLS"], ["wpa3", "В Enterprise-профилях применяется 802.1X"]]], "portal": ["Captive Portal", "applications", [["wifi", "Даёт доступ к локальному каналу"], ["dhcp", "Может объявить URI API через опцию 114"], ["http", "В уроке переносит проверочный GET и перенаправление"], ["https", "Защищает обмен с подлинным порталом"]]], "smtp": ["SMTP", "applications", [["dns", "MX указывает сервер доставки"], ["tls", "Защищает SMTP-участок"], ["imap", "Синхронизация уже доставленной почты"], ["pop3", "Получение писем из ящика"]]], "pop3": ["POP3", "applications", [["smtp", "Сначала доставляет письмо на сервер"], ["imap", "Предлагает синхронизацию состояния ящика"], ["tls", "Защищает аутентификацию и загрузку"]]], "imap": ["IMAP", "applications", [["smtp", "Передаёт письмо до этапа чтения"], ["pop3", "Упрощённый доступ для загрузки"], ["tls", "Защищает сеанс"]]], "ftp": ["FTP", "applications", [["ssh", "SFTP использует SSH и другое представление команд"], ["tls", "FTPS защищает FTP-каналы"], ["tcp", "Два отдельных соединения используют TCP"], ["smb", "Предоставляет сетевой доступ к общим папкам"]]], "smb": ["SMB", "applications", [["ftp", "Передаёт файлы иначе, обычно как отдельные операции загрузки"], ["quic", "Может нести SMB в отдельных реализациях"]]], "ssh": ["SSH", "security", [["tcp", "Несёт соединение SSH"], ["ftp", "SFTP использует SSH, FTP работает иначе"], ["socks", "SSH может предоставлять динамический SOCKS-прокси"]]], "tls": ["TLS/SSL", "security", [["https", "HTTP поверх защищённого соединения"], ["quic", "Использует рукопожатие TLS 1.3 для ключей QUIC"], ["imap", "Может открыть TLS сразу на 993/TCP"]]], "proxy": ["HTTP Proxy", "applications", [["http", "Определяет семантику посредника и CONNECT"], ["https", "Проходит через туннель после CONNECT"], ["reverse", "Принимает запросы со стороны сервера"], ["socks", "Предоставляет проксирование на другом уровне"]]], "socks": ["SOCKS5", "applications", [["proxy", "CONNECT на HTTP решает похожую задачу другой командой"], ["ssh", "Может предоставить локальный SOCKS endpoint"], ["tls", "TLS конечного приложения может проходить внутри туннеля"]]], "reverse": ["Reverse Proxy", "applications", [["proxy", "Представляет клиента, обратный прокси представляет сервис"], ["tls", "В примере завершается на узле прокси"], ["http", "Модель пересылки запроса и ответа"]]], "wireguard": ["WireGuard", "security", [["udp", "Внешние WireGuard-пакеты передаются датаграммами"], ["ip", "Внутри туннеля IPv4 или IPv6"], ["ipsec", "Другой подход к защите IP-трафика"]]], "ipsec": ["IPsec", "security", [["ip", "Защищаются пакеты сетевого уровня"], ["udp", "Переносит IKEv2 и ESP при NAT-T"], ["wireguard", "Альтернативный VPN поверх UDP"]]], "modbus": ["Modbus", "applications", [["tcp", "Переносит ADU для Modbus TCP"], ["tls", "Защищённый профиль Modbus Security использует TLS"]]]}</script>
