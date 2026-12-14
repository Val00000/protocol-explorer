# Как связаны протоколы

Связи в сети бывают разными. **Перенос** означает, что один формат вложен в другой. **Предварительный шаг** означает, что отдельно выполняется поиск имени или настройка доступа. **Альтернатива** связывает способы решения похожей задачи.

[Открыть интерактивную карту всех 39 протоколов](map.md){ .md-button .md-button--primary }

## Обзорная карта

```mermaid
flowchart LR
    NET["Ethernet · Wi-Fi · PPPoE"] --> IP["IPv4 · IPv6"]
    IP --> TR["TCP · UDP"]
    TR --> APP["Веб · почта · файлы · медиа"]
    TR --> SEC["TLS · QUIC"]
    SEC --> APP
    DNS["DNS · DoH · DNSSEC"] -. "Адрес сервиса" .-> APP
    VPN["WireGuard · IPsec"] -. "Защищённый IP-туннель" .-> IP
```

## Уровни и неоднозначные случаи

| Уровень | Что сюда относится в каталоге | Как понимать границы |
| --- | --- | --- |
| L1 — физический | Физические части Ethernet и Wi-Fi | Отдельного урока о радиосигнале или кабеле нет |
| L2 — канальный | Ethernet, Wi-Fi, WPA3, PPPoE, сегмент 802.1X | Wi-Fi и Ethernet включают физические спецификации. RADIUS работает на другом участке |
| L3 — сетевой | IP, IPv6, ICMP, IGMP, IPsec, внутренний трафик WireGuard | WireGuard снаружи использует UDP, а туннелирует IP |
| L4 — транспорт | TCP, UDP, QUIC | QUIC предоставляет транспортные потоки поверх UDP |
| L5 — сеанс | SOCKS5 в классификации источника | SOCKS5 проксирует сеансы, работает над TCP и может ретранслировать UDP |
| L6 — представление | TLS/SSL условно | TLS обеспечивает защиту обмена, на практике стоит между приложением и TCP. QUIC отдельно переносит рукопожатие TLS |
| L7 — приложения | HTTP, HTTPS, WebSocket, WebRTC, SIP, RTSP, RTMP, DNS, DoH, DNSSEC, DHCP, NTP, Captive Portal, SMTP, POP3, IMAP, FTP, SMB, SSH, HTTP Proxy, Reverse Proxy, Modbus, BGP по стеку, серверный RADIUS | BGP управляет маршрутами L3 через TCP-сессию. Портал и прокси описывают архитектурные роли |

## Основы и передача пакета

```mermaid
flowchart LR
    E["Ethernet"] --> P["PPPoE"]
    E --> I["IPv4 / IPv6"]
    W["Wi-Fi"] --> I
    I --> T["TCP"]
    I --> U["UDP"]
    U --> Q["QUIC"]
    I --> G["ICMP · IGMP"]
    B["BGP"] -->|"Изучает маршруты для"| I
    T -->|"Несёт сообщения"| B
    V["ICMPv6"] -->|"ND и SLAAC"| I
```

[BGP](../fundamentals/bgp.md) формирует представление о достижимых сетях. [IP](../fundamentals/ip.md) использует результат выбора маршрута при пересылке. На отдельном проводном участке кадр создаёт [Ethernet](../fundamentals/ethernet.md), а [ICMP](../fundamentals/icmp.md) может сообщить отправителю об ошибке доставки.

## Приложения и функции

```mermaid
flowchart LR
    D["DNS"] --> S["SMTP"]
    D --> H["HTTP"]
    H --> W["WebSocket, прокси, портал"]
    S --> I["Ящик"] --> M["IMAP / POP3"]
    F["FTP / SMB / Modbus"] --> T["TCP"]
    R["SIP / RTSP / WebRTC"] --> P["Обмен медиа"]
    X["RTMP"] --> T
    N["DHCP / NTP"] --> U["UDP"]
```

У [SIP](../applications/sip.md) и [RTSP](../applications/rtsp.md) команды управления отделены от RTP-медиа, но цели разные: вызов или воспроизведение. При открытии почтового ящика [SMTP](../applications/smtp.md) уже сыграл роль доставки, а [IMAP](../applications/imap.md) синхронизирует состояние ящика.

## Безопасность и границы защиты

```mermaid
flowchart LR
    A["WPA3"] --> W["Защита канала Wi-Fi"]
    R["802.1X + RADIUS"] --> W
    I["IPsec · WireGuard"] --> P["Защита IP между пирами"]
    T["TLS"] --> H["HTTPS"]
    H --> D["DoH"]
    S["DNSSEC"] --> V["Подлинность DNS-данных"]
    Q["SSH"] --> C["Доступ к удалённой машине"]
```

[WPA3](../security/wpa3.md) защищает беспроводной участок. [HTTPS](../security/https.md) защищает запрос от браузера до точки окончания TLS. Если этой точкой служит [Reverse Proxy](../applications/reverse.md), защита следующего участка задаётся отдельно. [DNSSEC](../security/dnssec.md) проверяет данные, а [DoH](../security/doh.md) защищает канал до резолвера.

## Где посмотреть обмен целиком

- [Открытие веб-страницы](../scenarios/index.md#open-web) связывает DNS, IP, TCP, TLS и HTTP.
- [Доступ к сети](../scenarios/index.md#join-lan) соединяет Wi-Fi, WPA3 и DHCP.
- [Доставка письма](../scenarios/index.md#mail) показывает DNS, SMTP и IMAP.
