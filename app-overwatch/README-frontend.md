# ⚔️ Overwatch CRUD — App Mobile

Aplicativo mobile para gerenciamento de heróis do Overwatch, desenvolvido com **React Native** e **Expo**.

---

## 🛠️ Tecnologias

- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/) ~54.0.33
- [Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API) (consumo da API REST)

---

## 📁 Estrutura de Pastas

```
app-overwatch/
├── src/
│   ├── screens/
│   │   └── HeroiScreen.js    # Tela principal com o CRUD completo
│   ├── services/
│   │   └── api.js            # Funções de comunicação com o backend
│   └── styles/
│       └── heroiStyles.js    # Estilos com a paleta visual do Overwatch
├── App.js                    # Componente raiz
├── index.js                  # Entry point do Expo
├── app.json                  # Configurações do Expo
└── package.json
```

---

## ⚙️ Configuração

### 1. Instalar dependências

```bash
cd app-overwatch
npm install
```

### 2. Configurar o IP do backend

Abra o arquivo `src/services/api.js` e substitua o IP pelo endereço da sua máquina na rede local:

```js
const API_URL = 'http://SEU_IP_LOCAL:3000/api';
```

Para descobrir seu IP, rode no cmd:

```bash
ipconfig
```

Use o valor de **Endereço IPv4** (ex: `192.168.1.100`).

> ⚠️ O celular e o PC precisam estar na **mesma rede Wi-Fi**.

### 3. Rodar o app

```bash
npx expo start
```

Escaneie o QR Code com o app **Expo Go** no celular.

---

## 📱 Funcionalidades

- ✅ **Listar** todos os heróis cadastrados
- ✅ **Cadastrar** novo herói com nome, função, dificuldade, descrição e foto
- ✅ **Editar** informações de um herói existente
- ✅ **Excluir** herói com confirmação
- ✅ Seletor visual de **função** (Tanque / Dano / Suporte)
- ✅ Seletor de **dificuldade** em estrelas (★☆☆ / ★★☆ / ★★★)
- ✅ Exibição de **foto** via URL
- ✅ **Badge** colorido por função no card do herói

---

## 🎨 Paleta de Cores

| Cor | Uso |
|-----|-----|
| `#0a1628` | Fundo principal (azul escuro) |
| `#f99e1a` | Destaque laranja (título, labels) |
| `#1e3a5f` | Cards e bordas |
| `#2980b9` | Badge Tanque |
| `#c0392b` | Badge Dano |
| `#27ae60` | Badge Suporte |

---

## 🔗 Dependência

O app consome a API do backend. Certifique-se de que o **backend está rodando** antes de usar o app.
