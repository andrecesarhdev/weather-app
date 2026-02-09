# 🌤️ Weather App — Clima em Tempo Real

Aplicação web de clima desenvolvida com **HTML5, CSS3 e JavaScript puro (Vanilla JS)**, que permite ao usuário pesquisar uma cidade e visualizar as condições climáticas atuais de forma clara, moderna e responsiva.

O projeto utiliza a **API gratuita Open-Meteo**, seguindo boas práticas de **Clean Code**, **modularização**, **UX moderna** e **separação de responsabilidades**.

---

## 📸 Preview
Interface com design moderno inspirado em **Glassmorphism**, degradês suaves que remetem ao céu e animações leves para melhor experiência do usuário.

---

## 🚀 Funcionalidades

- 🔍 Busca de clima por nome da cidade
- 🌍 Conversão de cidade para latitude/longitude (Geocoding)
- 🌡️ Exibição da temperatura atual
- 🌬️ Exibição da velocidade do vento
- ☀️ Ícones de clima baseados no código WMO (emojis)
- ⚠️ Tratamento de erros (cidade inválida ou falha na API)
- 📱 Layout responsivo (desktop e mobile)
- ✨ Animações suaves e design moderno

---

## 🛠️ Tecnologias Utilizadas

- **HTML5** — Estrutura semântica
- **CSS3** — Glassmorphism, gradientes, animações e responsividade
- **JavaScript (Vanilla JS)** — Lógica da aplicação
- **Open-Meteo API** — Dados meteorológicos gratuitos
- **Google Fonts** — Fonte *Poppins*

---

## 📂 Estrutura do Projeto

```text
weather-app/
│
├── index.html     # Estrutura da aplicação
├── style.css      # Estilos (Glassmorphism + Gradientes)
└── script.js      # Lógica da aplicação (API + UI)

🔁 Fluxo da Aplicação

O usuário digita o nome da cidade

A aplicação consulta a Geocoding API da Open-Meteo

Obtém latitude e longitude da cidade

Com as coordenadas, consulta a API de clima

Exibe os dados meteorológicos na interface

🧠 Arquitetura e Boas Práticas

Código modular e legível

Funções com responsabilidade única

Uso de async/await para chamadas assíncronas

Tratamento de erros com try/catch

Separação clara entre:

Busca de dados (API)

Lógica de negócio

Atualização da interface (DOM)

🌦️ Função de Ícones de Clima (WMO)

A função getWeatherIcon(wmoCode) converte códigos meteorológicos WMO em emojis para melhorar a experiência do usuário.

Exemplos:

0 → ☀️ (Céu limpo)

3 → ☁️ (Nublado)

61 → 🌧️ (Chuva)

95 → ⛈️ (Tempestade)

▶️ Como Executar o Projeto

Clone ou baixe este repositório

Abra a pasta no VS Code

Abra o arquivo index.html no navegador
(ou utilize a extensão Live Server)

Não é necessário instalar dependências.

📌 Requisitos

Navegador moderno (Chrome, Edge, Firefox)

Conexão com a internet (para consumo da API)

📈 Possíveis Melhorias Futuras

⏳ Loader animado durante a busca

🌙 Modo claro/escuro

📍 Detecção automática da localização do usuário

📆 Previsão para próximos dias

📱 Transformar em PWA

🚀 Deploy no GitHub Pages

👨‍💻 Autor

Projeto desenvolvido para fins educacionais e de portfólio, com foco em Front-End moderno, Clean Code e boas práticas de desenvolvimento web.
