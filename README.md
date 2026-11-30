# 🐾 Finanças Casal & Gatos | Victor & Rafaela

Aplicação web completa, moderna, responsiva (*mobile-first*) e instalável como **PWA (Progressive Web App)**, criada para o controle financeiro compartilhado do casal **Victor & Rafaela** com foco em estabilização financeira e acompanhamento transparente dos gastos dos gatos e da casa.

---

## 🚀 Principais Funcionalidades

### 1. 🔐 Acesso Compartilhado Simples & Tela de Bloqueio
- **Identificação do usuário atual**: Escolha rápida entre **Victor** 🧔 e **Rafaela** 👩.
- **PIN numérico compartilhado**: Senha inicial `2026` com teclado numérico virtual no celular e suporte a teclado físico.
- Permite alterar o PIN compartilhado a qualquer momento nas configurações.
- Botão rápido de **Bloquear / Sair** no topo.

### 2. 🛡️ Modo Estabilização & Cofre de Regularização Futura
- **Separação de Cartões Ativos e Pausados**:
  - **Cartões Ativos (No fluxo mensal e no cálculo do Saldo Livre)**:
    - *Mercado Pago* (Titular: Victor)
    - *Pan / BMG* (Titular: Rafaela)
    - *Santander* (Titular: Victor)
  - **Cofre de Regularização Futura / Pausados (Isolados do orçamento até a estabilização)**:
    - *Nubank Cartão* (Titular: Victor)
    - *Nubank Empréstimo* (Titular: Victor)
    - *Nubank Rafaela* (Titular: Rafaela)
    - *Banco Inter Casa* (Titular: Rafaela)
- **Banner Protetor**: Exibe em destaque no topo do painel o montante congelado (R$ 22.070,00), garantindo tranquilidade ao casal de que essas dívidas em pausa **não distorcem nem reduzem o Saldo Livre operacional do mês**.
- **Gestão Dinâmica de Cartões**:
  - Adicione e edite qualquer cartão (Nome, Titular Victor/Rafaela/Casa, Status Ativo/Pausado, Saldo de referência, Cor e Observações).
  - Alterne entre Pausado e Ativo conforme a evolução do plano financeiro.
  - Opcional: **Gerador de Acordo Negociado** para cartões pausados (ex: parcelas de quitação nos meses futuros).
  - Atualização automática e imediata das opções de **Forma de Pagamento** nos formulários de lançamento e filtros.

### 3. 📊 Dashboard & KPIs Operacionais
- **Receita Líquida Real**: Salários reais de Victor e Rafaela (excluindo empréstimos e repasses de terceiros).
- **Contas Fixas + Variáveis**: Despesas do mês pagas em Pix, Débito ou Dinheiro (Aluguel, Luz, Internet, etc.).
- **Cartões Ativos (Mês)**: Despesas faturadas nos cartões ativos para o mês.
- **Saldo Livre do Mês**: `Receita Líquida Real - Contas Fixas - Cartões Ativos`.
- **Gráfico de Rosca (Chart.js)**: Distribuição percentual dos gastos por categoria.
- **Tetos Mensais de Gastos**:
  - 🐾 **Pets / Gatos (Ração, Areia, Veterinário)**: Unificação dos custos felinos com barra de progresso e alertas visuais.
  - 🛒 **Supermercado & Feira**
  - 🛵 **Delivery & Lanches**
  - 🍿 **Lazer & Passeios**
  - Botão para personalizar os tetos de gastos a qualquer momento.

### 4. 📋 Extrato & Parcelamento Automático (1x a 12x)
- Filtros rápidos por texto, tipo (Despesa, Receita, Terceiros), categoria e forma de pagamento.
- **Parcelamento Inteligente**: Ao lançar compras parceladas em até 12x, o sistema calcula e projeta automaticamente as parcelas (`1/N`, `2/N`...) nos meses seguintes (`Nov/26`, `Dez/26`, `Jan/27`...).
- Mostra quem efetuou cada lançamento e o responsável pelo gasto.

### 5. 🤝 Separação de Terceiros & Empréstimos
- Aba dedicada para repasses de amigos, familiares e movimentações de empréstimos.
- Evita mascarar a real receita líquida e o custo de vida do casal.
- Indicadores de total a receber, total a repassar e saldo líquido de terceiros.

### 6. 📥 Exportação Excel (.xlsx) & Backups
- **Planilha Excel (.xlsx)** gerada com 3 abas organizadas via SheetJS:
  1. `Lancamentos`: Histórico detalhado de movimentações.
  2. `Resumo_Mensal`: Visão consolidada mês a mês (Receitas, Contas, Cartões, Saldo Livre, Gastos Gatos, etc.).
  3. `Cartoes_e_Dividas`: Tabela de cartões, limites e dívidas congeladas.
- **Exportação e Importação de Backup (.json)** para segurança total dos dados.

### 7. ☁️ Sincronização em Tempo Real (Firebase Firestore) + Fallback Local
- Integração nativa com **Firebase Firestore**:
  - Escuta em tempo real (`onSnapshot`) entre o celular do Victor e da Rafaela.
  - Qualquer lançamento, edição ou alteração de PIN reflete instantaneamente nos dois aparelhos.
- **Fallback para localStorage**: Se o Firebase ainda não estiver configurado ou o dispositivo estiver sem internet, os dados são salvos localmente e a aplicação funciona 100% offline.

---

## 📱 Instalação como Aplicativo (PWA)

O sistema possui manifesto PWA (`manifest.json`) e Service Worker (`sw.js`):
1. **No iPhone (iOS / Safari)**: Toque no botão de compartilhamento e selecione **"Adicionar à Tela de Início"**.
2. **No Android (Chrome)**: Toque no menu de três pontos e selecione **"Instalar aplicativo"**.
3. **No Computador (Chrome / Edge)**: Clique no ícone de instalação na barra de endereço.

---

## ⚙️ Como Ativar a Sincronização Firebase

1. Acesse o [Firebase Console](https://console.firebase.google.com/) e crie um projeto gratuito (ex: `financas-casal-gatos`).
2. Vá em **Criação > Firestore Database** e clique em **Criar banco de dados** (selecione modo de teste).
3. Em **Configurações do Projeto > Seus aplicativos**, adicione um Web App e copie o objeto `firebaseConfig`.
4. No aplicativo, abra a aba **Compartilhar & Excel**, cole o JSON no campo do Firebase e clique em **Salvar & Conectar Firebase**.
5. Pronto! Ambos os celulares passam a sincronizar em tempo real instantaneamente.
