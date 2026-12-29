/**
 * Finanças Casal & Gatos - Victor & Rafaela
 * Aplicação Web PWA Completa & Sincronizada em Tempo Real
 */

// ============================================================
// 1. CONFIGURAÇÕES, ESTADO GLOBAL E CONSTANTES
// ============================================================

const APP_STORAGE_KEY = 'financas_casal_gatos_db_v1';
const FIREBASE_CONFIG_KEY = 'financas_casal_firebase_cfg';
const SESSION_USER_KEY = 'financas_current_user';
const SESSION_UNLOCKED_KEY = 'financas_is_unlocked';

// Configuração padrão do Firebase Firestore do Casal
const DEFAULT_FIREBASE_CONFIG = {
  apiKey: "AIzaSyAyT_QhRi1HZf3nsasVCwzDVpZWP6HDx3w",
  authDomain: "dashboard-financeiro-casal.firebaseapp.com",
  projectId: "dashboard-financeiro-casal",
  storageBucket: "dashboard-financeiro-casal.firebasestorage.app",
  messagingSenderId: "1081739463613",
  appId: "1:1081739463613:web:02916051495917b745a0d4",
  measurementId: "G-PXHXLCV85D"
};

// Meses permitidos na navegação: Nov/2026 até Dez/2027 (14 meses)
const MONTHS_LIST = [
  {
    "id": "2026-07",
    "label": "Julho / 2026",
    "short": "Jul/26"
  },
  {
    "id": "2026-08",
    "label": "Agosto / 2026",
    "short": "Ago/26"
  },
  {
    "id": "2026-09",
    "label": "Setembro / 2026",
    "short": "Set/26"
  },
  {
    "id": "2026-10",
    "label": "Outubro / 2026",
    "short": "Out/26"
  },
  {
    "id": "2026-11",
    "label": "Novembro / 2026",
    "short": "Nov/26"
  },
  {
    "id": "2026-12",
    "label": "Dezembro / 2026",
    "short": "Dez/26"
  },
  {
    "id": "2027-01",
    "label": "Janeiro / 2027",
    "short": "Jan/27"
  },
  {
    "id": "2027-02",
    "label": "Fevereiro / 2027",
    "short": "Fev/27"
  },
  {
    "id": "2027-03",
    "label": "Março / 2027",
    "short": "Mar/27"
  },
  {
    "id": "2027-04",
    "label": "Abril / 2027",
    "short": "Abr/27"
  },
  {
    "id": "2027-05",
    "label": "Maio / 2027",
    "short": "Mai/27"
  },
  {
    "id": "2027-06",
    "label": "Junho / 2027",
    "short": "Jun/27"
  },
  {
    "id": "2027-07",
    "label": "Julho / 2027",
    "short": "Jul/27"
  },
  {
    "id": "2027-08",
    "label": "Agosto / 2027",
    "short": "Ago/27"
  },
  {
    "id": "2027-09",
    "label": "Setembro / 2027",
    "short": "Set/27"
  },
  {
    "id": "2027-10",
    "label": "Outubro / 2027",
    "short": "Out/27"
  },
  {
    "id": "2027-11",
    "label": "Novembro / 2027",
    "short": "Nov/27"
  },
  {
    "id": "2027-12",
    "label": "Dezembro / 2027",
    "short": "Dez/27"
  }
];

// Snapshot dos meses padrão iniciais (para diferenciar meses adicionados pelo usuário)
const BASE_MONTHS_LIST = MONTHS_LIST.map((m) => ({ ...m }));
const BASE_MONTH_IDS = new Set(BASE_MONTHS_LIST.map((m) => m.id));
const MAX_CALENDAR_MONTHS = 36;

// Dados iniciais padrão (Modo Estabilização de Victor & Rafaela)
const DEFAULT_DATABASE = {
  "version": 2,
  "pin": "2026",
  "budgets": {
    "pets": 280,
    "mercado": 1200,
    "delivery": 350,
    "lazer": 200
  },
  "cards": [
    {
      "id": "c_mp",
      "nome": "Mercado Pago",
      "titular": "Victor",
      "status": "ativo",
      "limite": 5000,
      "saldoReferencia": 7388.03,
      "diaFechamento": 3,
      "diaVencimento": 10,
      "cor": "#009EE3",
      "obs": "Dívida parcelada paga em dia (Total R$ 7.388,03)"
    },
    {
      "id": "c_picpay",
      "nome": "PicPay",
      "titular": "Victor",
      "status": "ativo",
      "limite": 3500,
      "saldoReferencia": 5283.54,
      "diaFechamento": 8,
      "diaVencimento": 15,
      "cor": "#11C76F",
      "obs": "Parcelamentos pagos em dia (Total R$ 5.283,54)"
    },
    {
      "id": "c_pan",
      "nome": "Pan / BMG",
      "titular": "Rafaela",
      "status": "ativo",
      "limite": 2500,
      "saldoReferencia": 1006.64,
      "diaFechamento": 5,
      "diaVencimento": 12,
      "cor": "#F37021",
      "obs": "Cartão Rafaela (Total R$ 1.006,64)"
    },
    {
      "id": "c_san",
      "nome": "Santander",
      "titular": "Victor",
      "status": "ativo",
      "limite": 4000,
      "saldoReferencia": 0,
      "diaFechamento": 8,
      "diaVencimento": 15,
      "cor": "#EC0000",
      "obs": "Cartão de reserva operacional"
    },
    {
      "id": "c_nu_v",
      "nome": "Nubank (Cartão & Empréstimo)",
      "titular": "Victor",
      "status": "pausado",
      "saldoReferencia": 14889.74,
      "diaFechamento": null,
      "diaVencimento": null,
      "cor": "#820AD1",
      "obs": "Dívida pendente de regularização futura no cofre (R$ 14.889,74)"
    },
    {
      "id": "c_inter",
      "nome": "Banco Inter Casa",
      "titular": "Rafaela",
      "status": "pausado",
      "saldoReferencia": 18532.54,
      "diaFechamento": null,
      "diaVencimento": null,
      "cor": "#FF7A00",
      "obs": "Dívida pendente de regularização futura no cofre (R$ 18.532,54)"
    }
  ],
  "transactions": [
    {
      "id": "tx_real_1",
      "tipo": "receita",
      "valor": 2300,
      "mes": "2026-07",
      "data": "2026-07-05",
      "descricao": "Salário Victor",
      "categoria": "Salário Victor",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_2",
      "tipo": "receita",
      "valor": 3270.16,
      "mes": "2026-07",
      "data": "2026-07-05",
      "descricao": "Salário Rafaela",
      "categoria": "Salário Rafaela",
      "formaPagamento": "pix",
      "responsavel": "Rafaela",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_3",
      "tipo": "receita",
      "valor": 20.45,
      "mes": "2026-07",
      "data": "2026-07-10",
      "descricao": "Mimi (Receita Extra)",
      "categoria": "Outros",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_4",
      "tipo": "despesa",
      "valor": 968.08,
      "mes": "2026-07",
      "data": "2026-07-10",
      "descricao": "Aluguel do Apartamento",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_5",
      "tipo": "despesa",
      "valor": 570,
      "mes": "2026-07",
      "data": "2026-07-10",
      "descricao": "Condomínio Residencial",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_6",
      "tipo": "despesa",
      "valor": 350,
      "mes": "2026-07",
      "data": "2026-07-15",
      "descricao": "Claro Celular / Fibra Óptica",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_7",
      "tipo": "despesa",
      "valor": 280,
      "mes": "2026-07",
      "data": "2026-07-12",
      "descricao": "Enel Energia Elétrica",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_8",
      "tipo": "despesa",
      "valor": 90,
      "mes": "2026-07",
      "data": "2026-07-14",
      "descricao": "Sabesp Água",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_9",
      "tipo": "despesa",
      "valor": 42,
      "mes": "2026-07",
      "data": "2026-07-18",
      "descricao": "Sueli",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_10",
      "tipo": "despesa",
      "valor": 97.6,
      "mes": "2026-07",
      "data": "2026-07-20",
      "descricao": "DAS MEI",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_11",
      "tipo": "despesa",
      "valor": 150,
      "mes": "2026-07",
      "data": "2026-07-08",
      "descricao": "Areia Higiênica dos Gatos",
      "categoria": "Pets / Gatos: Areia",
      "formaPagamento": "pix",
      "responsavel": "Gatos",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_12",
      "tipo": "despesa",
      "valor": 130,
      "mes": "2026-07",
      "data": "2026-07-09",
      "descricao": "Ração Premium dos Gatos",
      "categoria": "Pets / Gatos: Ração",
      "formaPagamento": "pix",
      "responsavel": "Gatos",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_13",
      "tipo": "despesa",
      "valor": 40,
      "mes": "2026-07",
      "data": "2026-07-07",
      "descricao": "Plano TV / Streaming",
      "categoria": "Lazer",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_14",
      "tipo": "despesa",
      "valor": 100,
      "mes": "2026-07",
      "data": "2026-07-16",
      "descricao": "Carro / Combustível",
      "categoria": "Transporte",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_15",
      "tipo": "despesa",
      "valor": 50,
      "mes": "2026-07",
      "data": "2026-07-22",
      "descricao": "Barbearia Victor",
      "categoria": "Saúde",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_16",
      "tipo": "despesa",
      "valor": 40.9,
      "mes": "2026-07",
      "data": "2026-07-05",
      "descricao": "Spotify Família",
      "categoria": "Lazer",
      "formaPagamento": "c_san",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_17",
      "tipo": "despesa",
      "valor": 55,
      "mes": "2026-07",
      "data": "2026-07-06",
      "descricao": "PlayStation Plus Victor",
      "categoria": "Lazer",
      "formaPagamento": "c_san",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_18",
      "tipo": "despesa",
      "valor": 972.88,
      "mes": "2026-07",
      "data": "2026-07-10",
      "descricao": "Fatura Mercado Pago (Compras & Parcelas)",
      "categoria": "Cartão de Crédito",
      "formaPagamento": "c_mp",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_19",
      "tipo": "despesa",
      "valor": 1345.8,
      "mes": "2026-07",
      "data": "2026-07-15",
      "descricao": "Fatura PicPay (Parcelamentos Ativos)",
      "categoria": "Cartão de Crédito",
      "formaPagamento": "c_picpay",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_20",
      "tipo": "despesa",
      "valor": 251.66,
      "mes": "2026-07",
      "data": "2026-07-12",
      "descricao": "Fatura Pan / BMG Rafaela",
      "categoria": "Cartão de Crédito",
      "formaPagamento": "c_pan",
      "responsavel": "Rafaela",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_21",
      "tipo": "receita",
      "valor": 2300,
      "mes": "2026-08",
      "data": "2026-08-05",
      "descricao": "Salário Victor",
      "categoria": "Salário Victor",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_22",
      "tipo": "receita",
      "valor": 3270.16,
      "mes": "2026-08",
      "data": "2026-08-05",
      "descricao": "Salário Rafaela",
      "categoria": "Salário Rafaela",
      "formaPagamento": "pix",
      "responsavel": "Rafaela",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_23",
      "tipo": "receita",
      "valor": 20.45,
      "mes": "2026-08",
      "data": "2026-08-10",
      "descricao": "Mimi (Receita Extra)",
      "categoria": "Outros",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_24",
      "tipo": "despesa",
      "valor": 968.08,
      "mes": "2026-08",
      "data": "2026-08-10",
      "descricao": "Aluguel do Apartamento",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_25",
      "tipo": "despesa",
      "valor": 570,
      "mes": "2026-08",
      "data": "2026-08-10",
      "descricao": "Condomínio Residencial",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_26",
      "tipo": "despesa",
      "valor": 350,
      "mes": "2026-08",
      "data": "2026-08-15",
      "descricao": "Claro Celular / Fibra Óptica",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_27",
      "tipo": "despesa",
      "valor": 280,
      "mes": "2026-08",
      "data": "2026-08-12",
      "descricao": "Enel Energia Elétrica",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_28",
      "tipo": "despesa",
      "valor": 90,
      "mes": "2026-08",
      "data": "2026-08-14",
      "descricao": "Sabesp Água",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_29",
      "tipo": "despesa",
      "valor": 42,
      "mes": "2026-08",
      "data": "2026-08-18",
      "descricao": "Sueli",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_30",
      "tipo": "despesa",
      "valor": 97.6,
      "mes": "2026-08",
      "data": "2026-08-20",
      "descricao": "DAS MEI",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_31",
      "tipo": "despesa",
      "valor": 150,
      "mes": "2026-08",
      "data": "2026-08-08",
      "descricao": "Areia Higiênica dos Gatos",
      "categoria": "Pets / Gatos: Areia",
      "formaPagamento": "pix",
      "responsavel": "Gatos",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_32",
      "tipo": "despesa",
      "valor": 130,
      "mes": "2026-08",
      "data": "2026-08-09",
      "descricao": "Ração Premium dos Gatos",
      "categoria": "Pets / Gatos: Ração",
      "formaPagamento": "pix",
      "responsavel": "Gatos",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_33",
      "tipo": "despesa",
      "valor": 40,
      "mes": "2026-08",
      "data": "2026-08-07",
      "descricao": "Plano TV / Streaming",
      "categoria": "Lazer",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_34",
      "tipo": "despesa",
      "valor": 100,
      "mes": "2026-08",
      "data": "2026-08-16",
      "descricao": "Carro / Combustível",
      "categoria": "Transporte",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_35",
      "tipo": "despesa",
      "valor": 50,
      "mes": "2026-08",
      "data": "2026-08-22",
      "descricao": "Barbearia Victor",
      "categoria": "Saúde",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_36",
      "tipo": "despesa",
      "valor": 40.9,
      "mes": "2026-08",
      "data": "2026-08-05",
      "descricao": "Spotify Família",
      "categoria": "Lazer",
      "formaPagamento": "c_san",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_37",
      "tipo": "despesa",
      "valor": 55,
      "mes": "2026-08",
      "data": "2026-08-06",
      "descricao": "PlayStation Plus Victor",
      "categoria": "Lazer",
      "formaPagamento": "c_san",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_38",
      "tipo": "despesa",
      "valor": 772.97,
      "mes": "2026-08",
      "data": "2026-08-10",
      "descricao": "Fatura Mercado Pago (Compras & Parcelas)",
      "categoria": "Cartão de Crédito",
      "formaPagamento": "c_mp",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_39",
      "tipo": "despesa",
      "valor": 627.99,
      "mes": "2026-08",
      "data": "2026-08-15",
      "descricao": "Fatura PicPay (Parcelamentos Ativos)",
      "categoria": "Cartão de Crédito",
      "formaPagamento": "c_picpay",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_40",
      "tipo": "despesa",
      "valor": 251.66,
      "mes": "2026-08",
      "data": "2026-08-12",
      "descricao": "Fatura Pan / BMG Rafaela",
      "categoria": "Cartão de Crédito",
      "formaPagamento": "c_pan",
      "responsavel": "Rafaela",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_41",
      "tipo": "receita",
      "valor": 2300,
      "mes": "2026-09",
      "data": "2026-09-05",
      "descricao": "Salário Victor",
      "categoria": "Salário Victor",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_42",
      "tipo": "receita",
      "valor": 3270.16,
      "mes": "2026-09",
      "data": "2026-09-05",
      "descricao": "Salário Rafaela",
      "categoria": "Salário Rafaela",
      "formaPagamento": "pix",
      "responsavel": "Rafaela",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_43",
      "tipo": "receita",
      "valor": 20.45,
      "mes": "2026-09",
      "data": "2026-09-10",
      "descricao": "Mimi (Receita Extra)",
      "categoria": "Outros",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_44",
      "tipo": "despesa",
      "valor": 968.08,
      "mes": "2026-09",
      "data": "2026-09-10",
      "descricao": "Aluguel do Apartamento",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_45",
      "tipo": "despesa",
      "valor": 570,
      "mes": "2026-09",
      "data": "2026-09-10",
      "descricao": "Condomínio Residencial",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_46",
      "tipo": "despesa",
      "valor": 350,
      "mes": "2026-09",
      "data": "2026-09-15",
      "descricao": "Claro Celular / Fibra Óptica",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_47",
      "tipo": "despesa",
      "valor": 280,
      "mes": "2026-09",
      "data": "2026-09-12",
      "descricao": "Enel Energia Elétrica",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_48",
      "tipo": "despesa",
      "valor": 90,
      "mes": "2026-09",
      "data": "2026-09-14",
      "descricao": "Sabesp Água",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_49",
      "tipo": "despesa",
      "valor": 42,
      "mes": "2026-09",
      "data": "2026-09-18",
      "descricao": "Sueli",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_50",
      "tipo": "despesa",
      "valor": 97.6,
      "mes": "2026-09",
      "data": "2026-09-20",
      "descricao": "DAS MEI",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_51",
      "tipo": "despesa",
      "valor": 150,
      "mes": "2026-09",
      "data": "2026-09-08",
      "descricao": "Areia Higiênica dos Gatos",
      "categoria": "Pets / Gatos: Areia",
      "formaPagamento": "pix",
      "responsavel": "Gatos",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_52",
      "tipo": "despesa",
      "valor": 130,
      "mes": "2026-09",
      "data": "2026-09-09",
      "descricao": "Ração Premium dos Gatos",
      "categoria": "Pets / Gatos: Ração",
      "formaPagamento": "pix",
      "responsavel": "Gatos",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_53",
      "tipo": "despesa",
      "valor": 40,
      "mes": "2026-09",
      "data": "2026-09-07",
      "descricao": "Plano TV / Streaming",
      "categoria": "Lazer",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_54",
      "tipo": "despesa",
      "valor": 100,
      "mes": "2026-09",
      "data": "2026-09-16",
      "descricao": "Carro / Combustível",
      "categoria": "Transporte",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_55",
      "tipo": "despesa",
      "valor": 50,
      "mes": "2026-09",
      "data": "2026-09-22",
      "descricao": "Barbearia Victor",
      "categoria": "Saúde",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_56",
      "tipo": "despesa",
      "valor": 40.9,
      "mes": "2026-09",
      "data": "2026-09-05",
      "descricao": "Spotify Família",
      "categoria": "Lazer",
      "formaPagamento": "c_san",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_57",
      "tipo": "despesa",
      "valor": 55,
      "mes": "2026-09",
      "data": "2026-09-06",
      "descricao": "PlayStation Plus Victor",
      "categoria": "Lazer",
      "formaPagamento": "c_san",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_58",
      "tipo": "despesa",
      "valor": 726.26,
      "mes": "2026-09",
      "data": "2026-09-10",
      "descricao": "Fatura Mercado Pago (Compras & Parcelas)",
      "categoria": "Cartão de Crédito",
      "formaPagamento": "c_mp",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_59",
      "tipo": "despesa",
      "valor": 627.99,
      "mes": "2026-09",
      "data": "2026-09-15",
      "descricao": "Fatura PicPay (Parcelamentos Ativos)",
      "categoria": "Cartão de Crédito",
      "formaPagamento": "c_picpay",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_60",
      "tipo": "despesa",
      "valor": 251.66,
      "mes": "2026-09",
      "data": "2026-09-12",
      "descricao": "Fatura Pan / BMG Rafaela",
      "categoria": "Cartão de Crédito",
      "formaPagamento": "c_pan",
      "responsavel": "Rafaela",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_61",
      "tipo": "receita",
      "valor": 2300,
      "mes": "2026-10",
      "data": "2026-10-05",
      "descricao": "Salário Victor",
      "categoria": "Salário Victor",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_62",
      "tipo": "receita",
      "valor": 3270.16,
      "mes": "2026-10",
      "data": "2026-10-05",
      "descricao": "Salário Rafaela",
      "categoria": "Salário Rafaela",
      "formaPagamento": "pix",
      "responsavel": "Rafaela",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_63",
      "tipo": "receita",
      "valor": 20.45,
      "mes": "2026-10",
      "data": "2026-10-10",
      "descricao": "Mimi (Receita Extra)",
      "categoria": "Outros",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_64",
      "tipo": "despesa",
      "valor": 968.08,
      "mes": "2026-10",
      "data": "2026-10-10",
      "descricao": "Aluguel do Apartamento",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_65",
      "tipo": "despesa",
      "valor": 570,
      "mes": "2026-10",
      "data": "2026-10-10",
      "descricao": "Condomínio Residencial",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_66",
      "tipo": "despesa",
      "valor": 350,
      "mes": "2026-10",
      "data": "2026-10-15",
      "descricao": "Claro Celular / Fibra Óptica",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_67",
      "tipo": "despesa",
      "valor": 280,
      "mes": "2026-10",
      "data": "2026-10-12",
      "descricao": "Enel Energia Elétrica",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_68",
      "tipo": "despesa",
      "valor": 90,
      "mes": "2026-10",
      "data": "2026-10-14",
      "descricao": "Sabesp Água",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_69",
      "tipo": "despesa",
      "valor": 42,
      "mes": "2026-10",
      "data": "2026-10-18",
      "descricao": "Sueli",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_70",
      "tipo": "despesa",
      "valor": 97.6,
      "mes": "2026-10",
      "data": "2026-10-20",
      "descricao": "DAS MEI",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_71",
      "tipo": "despesa",
      "valor": 150,
      "mes": "2026-10",
      "data": "2026-10-08",
      "descricao": "Areia Higiênica dos Gatos",
      "categoria": "Pets / Gatos: Areia",
      "formaPagamento": "pix",
      "responsavel": "Gatos",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_72",
      "tipo": "despesa",
      "valor": 130,
      "mes": "2026-10",
      "data": "2026-10-09",
      "descricao": "Ração Premium dos Gatos",
      "categoria": "Pets / Gatos: Ração",
      "formaPagamento": "pix",
      "responsavel": "Gatos",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_73",
      "tipo": "despesa",
      "valor": 40,
      "mes": "2026-10",
      "data": "2026-10-07",
      "descricao": "Plano TV / Streaming",
      "categoria": "Lazer",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_74",
      "tipo": "despesa",
      "valor": 100,
      "mes": "2026-10",
      "data": "2026-10-16",
      "descricao": "Carro / Combustível",
      "categoria": "Transporte",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_75",
      "tipo": "despesa",
      "valor": 50,
      "mes": "2026-10",
      "data": "2026-10-22",
      "descricao": "Barbearia Victor",
      "categoria": "Saúde",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_76",
      "tipo": "despesa",
      "valor": 40.9,
      "mes": "2026-10",
      "data": "2026-10-05",
      "descricao": "Spotify Família",
      "categoria": "Lazer",
      "formaPagamento": "c_san",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_77",
      "tipo": "despesa",
      "valor": 55,
      "mes": "2026-10",
      "data": "2026-10-06",
      "descricao": "PlayStation Plus Victor",
      "categoria": "Lazer",
      "formaPagamento": "c_san",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_78",
      "tipo": "despesa",
      "valor": 665.97,
      "mes": "2026-10",
      "data": "2026-10-10",
      "descricao": "Fatura Mercado Pago (Compras & Parcelas)",
      "categoria": "Cartão de Crédito",
      "formaPagamento": "c_mp",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_79",
      "tipo": "despesa",
      "valor": 627.99,
      "mes": "2026-10",
      "data": "2026-10-15",
      "descricao": "Fatura PicPay (Parcelamentos Ativos)",
      "categoria": "Cartão de Crédito",
      "formaPagamento": "c_picpay",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_80",
      "tipo": "despesa",
      "valor": 251.66,
      "mes": "2026-10",
      "data": "2026-10-12",
      "descricao": "Fatura Pan / BMG Rafaela",
      "categoria": "Cartão de Crédito",
      "formaPagamento": "c_pan",
      "responsavel": "Rafaela",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_81",
      "tipo": "receita",
      "valor": 2300,
      "mes": "2026-11",
      "data": "2026-11-05",
      "descricao": "Salário Victor",
      "categoria": "Salário Victor",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_82",
      "tipo": "receita",
      "valor": 3270.16,
      "mes": "2026-11",
      "data": "2026-11-05",
      "descricao": "Salário Rafaela",
      "categoria": "Salário Rafaela",
      "formaPagamento": "pix",
      "responsavel": "Rafaela",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_83",
      "tipo": "receita",
      "valor": 20.45,
      "mes": "2026-11",
      "data": "2026-11-10",
      "descricao": "Mimi (Receita Extra)",
      "categoria": "Outros",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_84",
      "tipo": "receita",
      "valor": 870.27,
      "mes": "2026-11",
      "data": "2026-11-28",
      "descricao": "1ª Parcela 13º Salário",
      "categoria": "Salário Victor",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_85",
      "tipo": "despesa",
      "valor": 968.08,
      "mes": "2026-11",
      "data": "2026-11-10",
      "descricao": "Aluguel do Apartamento",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_86",
      "tipo": "despesa",
      "valor": 570,
      "mes": "2026-11",
      "data": "2026-11-10",
      "descricao": "Condomínio Residencial",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_87",
      "tipo": "despesa",
      "valor": 350,
      "mes": "2026-11",
      "data": "2026-11-15",
      "descricao": "Claro Celular / Fibra Óptica",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_88",
      "tipo": "despesa",
      "valor": 280,
      "mes": "2026-11",
      "data": "2026-11-12",
      "descricao": "Enel Energia Elétrica",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_89",
      "tipo": "despesa",
      "valor": 90,
      "mes": "2026-11",
      "data": "2026-11-14",
      "descricao": "Sabesp Água",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_90",
      "tipo": "despesa",
      "valor": 42,
      "mes": "2026-11",
      "data": "2026-11-18",
      "descricao": "Sueli",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_91",
      "tipo": "despesa",
      "valor": 97.6,
      "mes": "2026-11",
      "data": "2026-11-20",
      "descricao": "DAS MEI",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_92",
      "tipo": "despesa",
      "valor": 150,
      "mes": "2026-11",
      "data": "2026-11-08",
      "descricao": "Areia Higiênica dos Gatos",
      "categoria": "Pets / Gatos: Areia",
      "formaPagamento": "pix",
      "responsavel": "Gatos",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_93",
      "tipo": "despesa",
      "valor": 130,
      "mes": "2026-11",
      "data": "2026-11-09",
      "descricao": "Ração Premium dos Gatos",
      "categoria": "Pets / Gatos: Ração",
      "formaPagamento": "pix",
      "responsavel": "Gatos",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_94",
      "tipo": "despesa",
      "valor": 40,
      "mes": "2026-11",
      "data": "2026-11-07",
      "descricao": "Plano TV / Streaming",
      "categoria": "Lazer",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_95",
      "tipo": "despesa",
      "valor": 100,
      "mes": "2026-11",
      "data": "2026-11-16",
      "descricao": "Carro / Combustível",
      "categoria": "Transporte",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_96",
      "tipo": "despesa",
      "valor": 50,
      "mes": "2026-11",
      "data": "2026-11-22",
      "descricao": "Barbearia Victor",
      "categoria": "Saúde",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_97",
      "tipo": "despesa",
      "valor": 180,
      "mes": "2026-11",
      "data": "2026-11-20",
      "descricao": "Licenciamento do Veículo",
      "categoria": "Transporte",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_98",
      "tipo": "despesa",
      "valor": 40.9,
      "mes": "2026-11",
      "data": "2026-11-05",
      "descricao": "Spotify Família",
      "categoria": "Lazer",
      "formaPagamento": "c_san",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_99",
      "tipo": "despesa",
      "valor": 55,
      "mes": "2026-11",
      "data": "2026-11-06",
      "descricao": "PlayStation Plus Victor",
      "categoria": "Lazer",
      "formaPagamento": "c_san",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_100",
      "tipo": "despesa",
      "valor": 646.19,
      "mes": "2026-11",
      "data": "2026-11-10",
      "descricao": "Fatura Mercado Pago (Compras & Parcelas)",
      "categoria": "Cartão de Crédito",
      "formaPagamento": "c_mp",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_101",
      "tipo": "despesa",
      "valor": 627.99,
      "mes": "2026-11",
      "data": "2026-11-15",
      "descricao": "Fatura PicPay (Parcelamentos Ativos)",
      "categoria": "Cartão de Crédito",
      "formaPagamento": "c_picpay",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_102",
      "tipo": "receita",
      "valor": 2300,
      "mes": "2026-12",
      "data": "2026-12-05",
      "descricao": "Salário Victor",
      "categoria": "Salário Victor",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_103",
      "tipo": "receita",
      "valor": 3270.16,
      "mes": "2026-12",
      "data": "2026-12-05",
      "descricao": "Salário Rafaela",
      "categoria": "Salário Rafaela",
      "formaPagamento": "pix",
      "responsavel": "Rafaela",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_104",
      "tipo": "receita",
      "valor": 20.45,
      "mes": "2026-12",
      "data": "2026-12-10",
      "descricao": "Mimi (Receita Extra)",
      "categoria": "Outros",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_105",
      "tipo": "receita",
      "valor": 1329.73,
      "mes": "2026-12",
      "data": "2026-12-20",
      "descricao": "2ª Parcela 13º Salário",
      "categoria": "Salário Rafaela",
      "formaPagamento": "pix",
      "responsavel": "Rafaela",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_106",
      "tipo": "despesa",
      "valor": 968.08,
      "mes": "2026-12",
      "data": "2026-12-10",
      "descricao": "Aluguel do Apartamento",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_107",
      "tipo": "despesa",
      "valor": 570,
      "mes": "2026-12",
      "data": "2026-12-10",
      "descricao": "Condomínio Residencial",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_108",
      "tipo": "despesa",
      "valor": 350,
      "mes": "2026-12",
      "data": "2026-12-15",
      "descricao": "Claro Celular / Fibra Óptica",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_109",
      "tipo": "despesa",
      "valor": 280,
      "mes": "2026-12",
      "data": "2026-12-12",
      "descricao": "Enel Energia Elétrica",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_110",
      "tipo": "despesa",
      "valor": 90,
      "mes": "2026-12",
      "data": "2026-12-14",
      "descricao": "Sabesp Água",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_111",
      "tipo": "despesa",
      "valor": 42,
      "mes": "2026-12",
      "data": "2026-12-18",
      "descricao": "Sueli",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_112",
      "tipo": "despesa",
      "valor": 97.6,
      "mes": "2026-12",
      "data": "2026-12-20",
      "descricao": "DAS MEI",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_113",
      "tipo": "despesa",
      "valor": 150,
      "mes": "2026-12",
      "data": "2026-12-08",
      "descricao": "Areia Higiênica dos Gatos",
      "categoria": "Pets / Gatos: Areia",
      "formaPagamento": "pix",
      "responsavel": "Gatos",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_114",
      "tipo": "despesa",
      "valor": 130,
      "mes": "2026-12",
      "data": "2026-12-09",
      "descricao": "Ração Premium dos Gatos",
      "categoria": "Pets / Gatos: Ração",
      "formaPagamento": "pix",
      "responsavel": "Gatos",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_115",
      "tipo": "despesa",
      "valor": 40,
      "mes": "2026-12",
      "data": "2026-12-07",
      "descricao": "Plano TV / Streaming",
      "categoria": "Lazer",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_116",
      "tipo": "despesa",
      "valor": 100,
      "mes": "2026-12",
      "data": "2026-12-16",
      "descricao": "Carro / Combustível",
      "categoria": "Transporte",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_117",
      "tipo": "despesa",
      "valor": 50,
      "mes": "2026-12",
      "data": "2026-12-22",
      "descricao": "Barbearia Victor",
      "categoria": "Saúde",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_118",
      "tipo": "despesa",
      "valor": 40.9,
      "mes": "2026-12",
      "data": "2026-12-05",
      "descricao": "Spotify Família",
      "categoria": "Lazer",
      "formaPagamento": "c_san",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_119",
      "tipo": "despesa",
      "valor": 55,
      "mes": "2026-12",
      "data": "2026-12-06",
      "descricao": "PlayStation Plus Victor",
      "categoria": "Lazer",
      "formaPagamento": "c_san",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_120",
      "tipo": "despesa",
      "valor": 626.45,
      "mes": "2026-12",
      "data": "2026-12-10",
      "descricao": "Fatura Mercado Pago (Compras & Parcelas)",
      "categoria": "Cartão de Crédito",
      "formaPagamento": "c_mp",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_121",
      "tipo": "despesa",
      "valor": 628.01,
      "mes": "2026-12",
      "data": "2026-12-15",
      "descricao": "Fatura PicPay (Parcelamentos Ativos)",
      "categoria": "Cartão de Crédito",
      "formaPagamento": "c_picpay",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_122",
      "tipo": "receita",
      "valor": 2300,
      "mes": "2027-01",
      "data": "2027-01-05",
      "descricao": "Salário Victor",
      "categoria": "Salário Victor",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_123",
      "tipo": "receita",
      "valor": 3270.16,
      "mes": "2027-01",
      "data": "2027-01-05",
      "descricao": "Salário Rafaela",
      "categoria": "Salário Rafaela",
      "formaPagamento": "pix",
      "responsavel": "Rafaela",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_124",
      "tipo": "receita",
      "valor": 20.45,
      "mes": "2027-01",
      "data": "2027-01-10",
      "descricao": "Mimi (Receita Extra)",
      "categoria": "Outros",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_125",
      "tipo": "despesa",
      "valor": 968.08,
      "mes": "2027-01",
      "data": "2027-01-10",
      "descricao": "Aluguel do Apartamento",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_126",
      "tipo": "despesa",
      "valor": 570,
      "mes": "2027-01",
      "data": "2027-01-10",
      "descricao": "Condomínio Residencial",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_127",
      "tipo": "despesa",
      "valor": 350,
      "mes": "2027-01",
      "data": "2027-01-15",
      "descricao": "Claro Celular / Fibra Óptica",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_128",
      "tipo": "despesa",
      "valor": 280,
      "mes": "2027-01",
      "data": "2027-01-12",
      "descricao": "Enel Energia Elétrica",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_129",
      "tipo": "despesa",
      "valor": 90,
      "mes": "2027-01",
      "data": "2027-01-14",
      "descricao": "Sabesp Água",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_130",
      "tipo": "despesa",
      "valor": 42,
      "mes": "2027-01",
      "data": "2027-01-18",
      "descricao": "Sueli",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_131",
      "tipo": "despesa",
      "valor": 97.6,
      "mes": "2027-01",
      "data": "2027-01-20",
      "descricao": "DAS MEI",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_132",
      "tipo": "despesa",
      "valor": 150,
      "mes": "2027-01",
      "data": "2027-01-08",
      "descricao": "Areia Higiênica dos Gatos",
      "categoria": "Pets / Gatos: Areia",
      "formaPagamento": "pix",
      "responsavel": "Gatos",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_133",
      "tipo": "despesa",
      "valor": 130,
      "mes": "2027-01",
      "data": "2027-01-09",
      "descricao": "Ração Premium dos Gatos",
      "categoria": "Pets / Gatos: Ração",
      "formaPagamento": "pix",
      "responsavel": "Gatos",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_134",
      "tipo": "despesa",
      "valor": 40,
      "mes": "2027-01",
      "data": "2027-01-07",
      "descricao": "Plano TV / Streaming",
      "categoria": "Lazer",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_135",
      "tipo": "despesa",
      "valor": 100,
      "mes": "2027-01",
      "data": "2027-01-16",
      "descricao": "Carro / Combustível",
      "categoria": "Transporte",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_136",
      "tipo": "despesa",
      "valor": 50,
      "mes": "2027-01",
      "data": "2027-01-22",
      "descricao": "Barbearia Victor",
      "categoria": "Saúde",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_137",
      "tipo": "despesa",
      "valor": 180,
      "mes": "2027-01",
      "data": "2027-01-11",
      "descricao": "Parcela IPVA Automóvel",
      "categoria": "Transporte",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_138",
      "tipo": "despesa",
      "valor": 40.9,
      "mes": "2027-01",
      "data": "2027-01-05",
      "descricao": "Spotify Família",
      "categoria": "Lazer",
      "formaPagamento": "c_san",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_139",
      "tipo": "despesa",
      "valor": 55,
      "mes": "2027-01",
      "data": "2027-01-06",
      "descricao": "PlayStation Plus Victor",
      "categoria": "Lazer",
      "formaPagamento": "c_san",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_140",
      "tipo": "despesa",
      "valor": 577.21,
      "mes": "2027-01",
      "data": "2027-01-10",
      "descricao": "Fatura Mercado Pago (Compras & Parcelas)",
      "categoria": "Cartão de Crédito",
      "formaPagamento": "c_mp",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_141",
      "tipo": "despesa",
      "valor": 265.93,
      "mes": "2027-01",
      "data": "2027-01-15",
      "descricao": "Fatura PicPay (Parcelamentos Ativos)",
      "categoria": "Cartão de Crédito",
      "formaPagamento": "c_picpay",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_142",
      "tipo": "receita",
      "valor": 2300,
      "mes": "2027-02",
      "data": "2027-02-05",
      "descricao": "Salário Victor",
      "categoria": "Salário Victor",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_143",
      "tipo": "receita",
      "valor": 3270.16,
      "mes": "2027-02",
      "data": "2027-02-05",
      "descricao": "Salário Rafaela",
      "categoria": "Salário Rafaela",
      "formaPagamento": "pix",
      "responsavel": "Rafaela",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_144",
      "tipo": "receita",
      "valor": 20.45,
      "mes": "2027-02",
      "data": "2027-02-10",
      "descricao": "Mimi (Receita Extra)",
      "categoria": "Outros",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_145",
      "tipo": "despesa",
      "valor": 968.08,
      "mes": "2027-02",
      "data": "2027-02-10",
      "descricao": "Aluguel do Apartamento",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_146",
      "tipo": "despesa",
      "valor": 570,
      "mes": "2027-02",
      "data": "2027-02-10",
      "descricao": "Condomínio Residencial",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_147",
      "tipo": "despesa",
      "valor": 350,
      "mes": "2027-02",
      "data": "2027-02-15",
      "descricao": "Claro Celular / Fibra Óptica",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_148",
      "tipo": "despesa",
      "valor": 280,
      "mes": "2027-02",
      "data": "2027-02-12",
      "descricao": "Enel Energia Elétrica",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_149",
      "tipo": "despesa",
      "valor": 90,
      "mes": "2027-02",
      "data": "2027-02-14",
      "descricao": "Sabesp Água",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_150",
      "tipo": "despesa",
      "valor": 42,
      "mes": "2027-02",
      "data": "2027-02-18",
      "descricao": "Sueli",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_151",
      "tipo": "despesa",
      "valor": 97.6,
      "mes": "2027-02",
      "data": "2027-02-20",
      "descricao": "DAS MEI",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_152",
      "tipo": "despesa",
      "valor": 150,
      "mes": "2027-02",
      "data": "2027-02-08",
      "descricao": "Areia Higiênica dos Gatos",
      "categoria": "Pets / Gatos: Areia",
      "formaPagamento": "pix",
      "responsavel": "Gatos",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_153",
      "tipo": "despesa",
      "valor": 130,
      "mes": "2027-02",
      "data": "2027-02-09",
      "descricao": "Ração Premium dos Gatos",
      "categoria": "Pets / Gatos: Ração",
      "formaPagamento": "pix",
      "responsavel": "Gatos",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_154",
      "tipo": "despesa",
      "valor": 40,
      "mes": "2027-02",
      "data": "2027-02-07",
      "descricao": "Plano TV / Streaming",
      "categoria": "Lazer",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_155",
      "tipo": "despesa",
      "valor": 100,
      "mes": "2027-02",
      "data": "2027-02-16",
      "descricao": "Carro / Combustível",
      "categoria": "Transporte",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_156",
      "tipo": "despesa",
      "valor": 50,
      "mes": "2027-02",
      "data": "2027-02-22",
      "descricao": "Barbearia Victor",
      "categoria": "Saúde",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_157",
      "tipo": "despesa",
      "valor": 180,
      "mes": "2027-02",
      "data": "2027-02-11",
      "descricao": "Parcela IPVA Automóvel",
      "categoria": "Transporte",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_158",
      "tipo": "despesa",
      "valor": 40.9,
      "mes": "2027-02",
      "data": "2027-02-05",
      "descricao": "Spotify Família",
      "categoria": "Lazer",
      "formaPagamento": "c_san",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_159",
      "tipo": "despesa",
      "valor": 55,
      "mes": "2027-02",
      "data": "2027-02-06",
      "descricao": "PlayStation Plus Victor",
      "categoria": "Lazer",
      "formaPagamento": "c_san",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_160",
      "tipo": "despesa",
      "valor": 364.24,
      "mes": "2027-02",
      "data": "2027-02-10",
      "descricao": "Fatura Mercado Pago (Compras & Parcelas)",
      "categoria": "Cartão de Crédito",
      "formaPagamento": "c_mp",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_161",
      "tipo": "despesa",
      "valor": 265.93,
      "mes": "2027-02",
      "data": "2027-02-15",
      "descricao": "Fatura PicPay (Parcelamentos Ativos)",
      "categoria": "Cartão de Crédito",
      "formaPagamento": "c_picpay",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_162",
      "tipo": "receita",
      "valor": 2300,
      "mes": "2027-03",
      "data": "2027-03-05",
      "descricao": "Salário Victor",
      "categoria": "Salário Victor",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_163",
      "tipo": "receita",
      "valor": 3270.16,
      "mes": "2027-03",
      "data": "2027-03-05",
      "descricao": "Salário Rafaela",
      "categoria": "Salário Rafaela",
      "formaPagamento": "pix",
      "responsavel": "Rafaela",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_164",
      "tipo": "receita",
      "valor": 20.45,
      "mes": "2027-03",
      "data": "2027-03-10",
      "descricao": "Mimi (Receita Extra)",
      "categoria": "Outros",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_165",
      "tipo": "despesa",
      "valor": 968.08,
      "mes": "2027-03",
      "data": "2027-03-10",
      "descricao": "Aluguel do Apartamento",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_166",
      "tipo": "despesa",
      "valor": 570,
      "mes": "2027-03",
      "data": "2027-03-10",
      "descricao": "Condomínio Residencial",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_167",
      "tipo": "despesa",
      "valor": 350,
      "mes": "2027-03",
      "data": "2027-03-15",
      "descricao": "Claro Celular / Fibra Óptica",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_168",
      "tipo": "despesa",
      "valor": 280,
      "mes": "2027-03",
      "data": "2027-03-12",
      "descricao": "Enel Energia Elétrica",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_169",
      "tipo": "despesa",
      "valor": 90,
      "mes": "2027-03",
      "data": "2027-03-14",
      "descricao": "Sabesp Água",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_170",
      "tipo": "despesa",
      "valor": 42,
      "mes": "2027-03",
      "data": "2027-03-18",
      "descricao": "Sueli",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_171",
      "tipo": "despesa",
      "valor": 97.6,
      "mes": "2027-03",
      "data": "2027-03-20",
      "descricao": "DAS MEI",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_172",
      "tipo": "despesa",
      "valor": 150,
      "mes": "2027-03",
      "data": "2027-03-08",
      "descricao": "Areia Higiênica dos Gatos",
      "categoria": "Pets / Gatos: Areia",
      "formaPagamento": "pix",
      "responsavel": "Gatos",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_173",
      "tipo": "despesa",
      "valor": 130,
      "mes": "2027-03",
      "data": "2027-03-09",
      "descricao": "Ração Premium dos Gatos",
      "categoria": "Pets / Gatos: Ração",
      "formaPagamento": "pix",
      "responsavel": "Gatos",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_174",
      "tipo": "despesa",
      "valor": 40,
      "mes": "2027-03",
      "data": "2027-03-07",
      "descricao": "Plano TV / Streaming",
      "categoria": "Lazer",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_175",
      "tipo": "despesa",
      "valor": 100,
      "mes": "2027-03",
      "data": "2027-03-16",
      "descricao": "Carro / Combustível",
      "categoria": "Transporte",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_176",
      "tipo": "despesa",
      "valor": 50,
      "mes": "2027-03",
      "data": "2027-03-22",
      "descricao": "Barbearia Victor",
      "categoria": "Saúde",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_177",
      "tipo": "despesa",
      "valor": 180,
      "mes": "2027-03",
      "data": "2027-03-11",
      "descricao": "Parcela IPVA Automóvel",
      "categoria": "Transporte",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_178",
      "tipo": "despesa",
      "valor": 40.9,
      "mes": "2027-03",
      "data": "2027-03-05",
      "descricao": "Spotify Família",
      "categoria": "Lazer",
      "formaPagamento": "c_san",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_179",
      "tipo": "despesa",
      "valor": 55,
      "mes": "2027-03",
      "data": "2027-03-06",
      "descricao": "PlayStation Plus Victor",
      "categoria": "Lazer",
      "formaPagamento": "c_san",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_180",
      "tipo": "despesa",
      "valor": 280.27,
      "mes": "2027-03",
      "data": "2027-03-10",
      "descricao": "Fatura Mercado Pago (Compras & Parcelas)",
      "categoria": "Cartão de Crédito",
      "formaPagamento": "c_mp",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_181",
      "tipo": "despesa",
      "valor": 265.91,
      "mes": "2027-03",
      "data": "2027-03-15",
      "descricao": "Fatura PicPay (Parcelamentos Ativos)",
      "categoria": "Cartão de Crédito",
      "formaPagamento": "c_picpay",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_182",
      "tipo": "receita",
      "valor": 2300,
      "mes": "2027-04",
      "data": "2027-04-05",
      "descricao": "Salário Victor",
      "categoria": "Salário Victor",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_183",
      "tipo": "receita",
      "valor": 3270.16,
      "mes": "2027-04",
      "data": "2027-04-05",
      "descricao": "Salário Rafaela",
      "categoria": "Salário Rafaela",
      "formaPagamento": "pix",
      "responsavel": "Rafaela",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_184",
      "tipo": "receita",
      "valor": 20.45,
      "mes": "2027-04",
      "data": "2027-04-10",
      "descricao": "Mimi (Receita Extra)",
      "categoria": "Outros",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_185",
      "tipo": "despesa",
      "valor": 968.08,
      "mes": "2027-04",
      "data": "2027-04-10",
      "descricao": "Aluguel do Apartamento",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_186",
      "tipo": "despesa",
      "valor": 570,
      "mes": "2027-04",
      "data": "2027-04-10",
      "descricao": "Condomínio Residencial",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_187",
      "tipo": "despesa",
      "valor": 350,
      "mes": "2027-04",
      "data": "2027-04-15",
      "descricao": "Claro Celular / Fibra Óptica",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_188",
      "tipo": "despesa",
      "valor": 280,
      "mes": "2027-04",
      "data": "2027-04-12",
      "descricao": "Enel Energia Elétrica",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_189",
      "tipo": "despesa",
      "valor": 90,
      "mes": "2027-04",
      "data": "2027-04-14",
      "descricao": "Sabesp Água",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_190",
      "tipo": "despesa",
      "valor": 42,
      "mes": "2027-04",
      "data": "2027-04-18",
      "descricao": "Sueli",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_191",
      "tipo": "despesa",
      "valor": 97.6,
      "mes": "2027-04",
      "data": "2027-04-20",
      "descricao": "DAS MEI",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_192",
      "tipo": "despesa",
      "valor": 150,
      "mes": "2027-04",
      "data": "2027-04-08",
      "descricao": "Areia Higiênica dos Gatos",
      "categoria": "Pets / Gatos: Areia",
      "formaPagamento": "pix",
      "responsavel": "Gatos",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_193",
      "tipo": "despesa",
      "valor": 130,
      "mes": "2027-04",
      "data": "2027-04-09",
      "descricao": "Ração Premium dos Gatos",
      "categoria": "Pets / Gatos: Ração",
      "formaPagamento": "pix",
      "responsavel": "Gatos",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_194",
      "tipo": "despesa",
      "valor": 40,
      "mes": "2027-04",
      "data": "2027-04-07",
      "descricao": "Plano TV / Streaming",
      "categoria": "Lazer",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_195",
      "tipo": "despesa",
      "valor": 100,
      "mes": "2027-04",
      "data": "2027-04-16",
      "descricao": "Carro / Combustível",
      "categoria": "Transporte",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_196",
      "tipo": "despesa",
      "valor": 50,
      "mes": "2027-04",
      "data": "2027-04-22",
      "descricao": "Barbearia Victor",
      "categoria": "Saúde",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_197",
      "tipo": "despesa",
      "valor": 180,
      "mes": "2027-04",
      "data": "2027-04-11",
      "descricao": "Parcela IPVA Automóvel",
      "categoria": "Transporte",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_198",
      "tipo": "despesa",
      "valor": 40.9,
      "mes": "2027-04",
      "data": "2027-04-05",
      "descricao": "Spotify Família",
      "categoria": "Lazer",
      "formaPagamento": "c_san",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_199",
      "tipo": "despesa",
      "valor": 55,
      "mes": "2027-04",
      "data": "2027-04-06",
      "descricao": "PlayStation Plus Victor",
      "categoria": "Lazer",
      "formaPagamento": "c_san",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_200",
      "tipo": "despesa",
      "valor": 280.27,
      "mes": "2027-04",
      "data": "2027-04-10",
      "descricao": "Fatura Mercado Pago (Compras & Parcelas)",
      "categoria": "Cartão de Crédito",
      "formaPagamento": "c_mp",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_201",
      "tipo": "receita",
      "valor": 2300,
      "mes": "2027-05",
      "data": "2027-05-05",
      "descricao": "Salário Victor",
      "categoria": "Salário Victor",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_202",
      "tipo": "receita",
      "valor": 3270.16,
      "mes": "2027-05",
      "data": "2027-05-05",
      "descricao": "Salário Rafaela",
      "categoria": "Salário Rafaela",
      "formaPagamento": "pix",
      "responsavel": "Rafaela",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_203",
      "tipo": "receita",
      "valor": 20.45,
      "mes": "2027-05",
      "data": "2027-05-10",
      "descricao": "Mimi (Receita Extra)",
      "categoria": "Outros",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_204",
      "tipo": "despesa",
      "valor": 968.08,
      "mes": "2027-05",
      "data": "2027-05-10",
      "descricao": "Aluguel do Apartamento",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_205",
      "tipo": "despesa",
      "valor": 570,
      "mes": "2027-05",
      "data": "2027-05-10",
      "descricao": "Condomínio Residencial",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_206",
      "tipo": "despesa",
      "valor": 350,
      "mes": "2027-05",
      "data": "2027-05-15",
      "descricao": "Claro Celular / Fibra Óptica",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_207",
      "tipo": "despesa",
      "valor": 280,
      "mes": "2027-05",
      "data": "2027-05-12",
      "descricao": "Enel Energia Elétrica",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_208",
      "tipo": "despesa",
      "valor": 90,
      "mes": "2027-05",
      "data": "2027-05-14",
      "descricao": "Sabesp Água",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_209",
      "tipo": "despesa",
      "valor": 42,
      "mes": "2027-05",
      "data": "2027-05-18",
      "descricao": "Sueli",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_210",
      "tipo": "despesa",
      "valor": 97.6,
      "mes": "2027-05",
      "data": "2027-05-20",
      "descricao": "DAS MEI",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_211",
      "tipo": "despesa",
      "valor": 150,
      "mes": "2027-05",
      "data": "2027-05-08",
      "descricao": "Areia Higiênica dos Gatos",
      "categoria": "Pets / Gatos: Areia",
      "formaPagamento": "pix",
      "responsavel": "Gatos",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_212",
      "tipo": "despesa",
      "valor": 130,
      "mes": "2027-05",
      "data": "2027-05-09",
      "descricao": "Ração Premium dos Gatos",
      "categoria": "Pets / Gatos: Ração",
      "formaPagamento": "pix",
      "responsavel": "Gatos",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_213",
      "tipo": "despesa",
      "valor": 40,
      "mes": "2027-05",
      "data": "2027-05-07",
      "descricao": "Plano TV / Streaming",
      "categoria": "Lazer",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_214",
      "tipo": "despesa",
      "valor": 100,
      "mes": "2027-05",
      "data": "2027-05-16",
      "descricao": "Carro / Combustível",
      "categoria": "Transporte",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_215",
      "tipo": "despesa",
      "valor": 50,
      "mes": "2027-05",
      "data": "2027-05-22",
      "descricao": "Barbearia Victor",
      "categoria": "Saúde",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_216",
      "tipo": "despesa",
      "valor": 180,
      "mes": "2027-05",
      "data": "2027-05-11",
      "descricao": "Parcela IPVA Automóvel",
      "categoria": "Transporte",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_217",
      "tipo": "despesa",
      "valor": 40.9,
      "mes": "2027-05",
      "data": "2027-05-05",
      "descricao": "Spotify Família",
      "categoria": "Lazer",
      "formaPagamento": "c_san",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_218",
      "tipo": "despesa",
      "valor": 55,
      "mes": "2027-05",
      "data": "2027-05-06",
      "descricao": "PlayStation Plus Victor",
      "categoria": "Lazer",
      "formaPagamento": "c_san",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_219",
      "tipo": "despesa",
      "valor": 280.27,
      "mes": "2027-05",
      "data": "2027-05-10",
      "descricao": "Fatura Mercado Pago (Compras & Parcelas)",
      "categoria": "Cartão de Crédito",
      "formaPagamento": "c_mp",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_220",
      "tipo": "receita",
      "valor": 2300,
      "mes": "2027-06",
      "data": "2027-06-05",
      "descricao": "Salário Victor",
      "categoria": "Salário Victor",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_221",
      "tipo": "receita",
      "valor": 3270.16,
      "mes": "2027-06",
      "data": "2027-06-05",
      "descricao": "Salário Rafaela",
      "categoria": "Salário Rafaela",
      "formaPagamento": "pix",
      "responsavel": "Rafaela",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_222",
      "tipo": "receita",
      "valor": 20.45,
      "mes": "2027-06",
      "data": "2027-06-10",
      "descricao": "Mimi (Receita Extra)",
      "categoria": "Outros",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_223",
      "tipo": "despesa",
      "valor": 968.08,
      "mes": "2027-06",
      "data": "2027-06-10",
      "descricao": "Aluguel do Apartamento",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_224",
      "tipo": "despesa",
      "valor": 570,
      "mes": "2027-06",
      "data": "2027-06-10",
      "descricao": "Condomínio Residencial",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_225",
      "tipo": "despesa",
      "valor": 350,
      "mes": "2027-06",
      "data": "2027-06-15",
      "descricao": "Claro Celular / Fibra Óptica",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_226",
      "tipo": "despesa",
      "valor": 280,
      "mes": "2027-06",
      "data": "2027-06-12",
      "descricao": "Enel Energia Elétrica",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_227",
      "tipo": "despesa",
      "valor": 90,
      "mes": "2027-06",
      "data": "2027-06-14",
      "descricao": "Sabesp Água",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_228",
      "tipo": "despesa",
      "valor": 42,
      "mes": "2027-06",
      "data": "2027-06-18",
      "descricao": "Sueli",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_229",
      "tipo": "despesa",
      "valor": 97.6,
      "mes": "2027-06",
      "data": "2027-06-20",
      "descricao": "DAS MEI",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_230",
      "tipo": "despesa",
      "valor": 150,
      "mes": "2027-06",
      "data": "2027-06-08",
      "descricao": "Areia Higiênica dos Gatos",
      "categoria": "Pets / Gatos: Areia",
      "formaPagamento": "pix",
      "responsavel": "Gatos",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_231",
      "tipo": "despesa",
      "valor": 130,
      "mes": "2027-06",
      "data": "2027-06-09",
      "descricao": "Ração Premium dos Gatos",
      "categoria": "Pets / Gatos: Ração",
      "formaPagamento": "pix",
      "responsavel": "Gatos",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_232",
      "tipo": "despesa",
      "valor": 40,
      "mes": "2027-06",
      "data": "2027-06-07",
      "descricao": "Plano TV / Streaming",
      "categoria": "Lazer",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_233",
      "tipo": "despesa",
      "valor": 100,
      "mes": "2027-06",
      "data": "2027-06-16",
      "descricao": "Carro / Combustível",
      "categoria": "Transporte",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_234",
      "tipo": "despesa",
      "valor": 50,
      "mes": "2027-06",
      "data": "2027-06-22",
      "descricao": "Barbearia Victor",
      "categoria": "Saúde",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_235",
      "tipo": "despesa",
      "valor": 40.9,
      "mes": "2027-06",
      "data": "2027-06-05",
      "descricao": "Spotify Família",
      "categoria": "Lazer",
      "formaPagamento": "c_san",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_236",
      "tipo": "despesa",
      "valor": 55,
      "mes": "2027-06",
      "data": "2027-06-06",
      "descricao": "PlayStation Plus Victor",
      "categoria": "Lazer",
      "formaPagamento": "c_san",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_237",
      "tipo": "despesa",
      "valor": 232.52,
      "mes": "2027-06",
      "data": "2027-06-10",
      "descricao": "Fatura Mercado Pago (Compras & Parcelas)",
      "categoria": "Cartão de Crédito",
      "formaPagamento": "c_mp",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_238",
      "tipo": "receita",
      "valor": 2300,
      "mes": "2027-07",
      "data": "2027-07-05",
      "descricao": "Salário Victor",
      "categoria": "Salário Victor",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_239",
      "tipo": "receita",
      "valor": 3270.16,
      "mes": "2027-07",
      "data": "2027-07-05",
      "descricao": "Salário Rafaela",
      "categoria": "Salário Rafaela",
      "formaPagamento": "pix",
      "responsavel": "Rafaela",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_240",
      "tipo": "receita",
      "valor": 20.45,
      "mes": "2027-07",
      "data": "2027-07-10",
      "descricao": "Mimi (Receita Extra)",
      "categoria": "Outros",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_241",
      "tipo": "despesa",
      "valor": 968.08,
      "mes": "2027-07",
      "data": "2027-07-10",
      "descricao": "Aluguel do Apartamento",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_242",
      "tipo": "despesa",
      "valor": 570,
      "mes": "2027-07",
      "data": "2027-07-10",
      "descricao": "Condomínio Residencial",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_243",
      "tipo": "despesa",
      "valor": 350,
      "mes": "2027-07",
      "data": "2027-07-15",
      "descricao": "Claro Celular / Fibra Óptica",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_244",
      "tipo": "despesa",
      "valor": 280,
      "mes": "2027-07",
      "data": "2027-07-12",
      "descricao": "Enel Energia Elétrica",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_245",
      "tipo": "despesa",
      "valor": 90,
      "mes": "2027-07",
      "data": "2027-07-14",
      "descricao": "Sabesp Água",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_246",
      "tipo": "despesa",
      "valor": 42,
      "mes": "2027-07",
      "data": "2027-07-18",
      "descricao": "Sueli",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_247",
      "tipo": "despesa",
      "valor": 97.6,
      "mes": "2027-07",
      "data": "2027-07-20",
      "descricao": "DAS MEI",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_248",
      "tipo": "despesa",
      "valor": 150,
      "mes": "2027-07",
      "data": "2027-07-08",
      "descricao": "Areia Higiênica dos Gatos",
      "categoria": "Pets / Gatos: Areia",
      "formaPagamento": "pix",
      "responsavel": "Gatos",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_249",
      "tipo": "despesa",
      "valor": 130,
      "mes": "2027-07",
      "data": "2027-07-09",
      "descricao": "Ração Premium dos Gatos",
      "categoria": "Pets / Gatos: Ração",
      "formaPagamento": "pix",
      "responsavel": "Gatos",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_250",
      "tipo": "despesa",
      "valor": 40,
      "mes": "2027-07",
      "data": "2027-07-07",
      "descricao": "Plano TV / Streaming",
      "categoria": "Lazer",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_251",
      "tipo": "despesa",
      "valor": 100,
      "mes": "2027-07",
      "data": "2027-07-16",
      "descricao": "Carro / Combustível",
      "categoria": "Transporte",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_252",
      "tipo": "despesa",
      "valor": 50,
      "mes": "2027-07",
      "data": "2027-07-22",
      "descricao": "Barbearia Victor",
      "categoria": "Saúde",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_253",
      "tipo": "despesa",
      "valor": 40.9,
      "mes": "2027-07",
      "data": "2027-07-05",
      "descricao": "Spotify Família",
      "categoria": "Lazer",
      "formaPagamento": "c_san",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_254",
      "tipo": "despesa",
      "valor": 55,
      "mes": "2027-07",
      "data": "2027-07-06",
      "descricao": "PlayStation Plus Victor",
      "categoria": "Lazer",
      "formaPagamento": "c_san",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_255",
      "tipo": "despesa",
      "valor": 232.52,
      "mes": "2027-07",
      "data": "2027-07-10",
      "descricao": "Fatura Mercado Pago (Compras & Parcelas)",
      "categoria": "Cartão de Crédito",
      "formaPagamento": "c_mp",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_256",
      "tipo": "receita",
      "valor": 2300,
      "mes": "2027-08",
      "data": "2027-08-05",
      "descricao": "Salário Victor",
      "categoria": "Salário Victor",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_257",
      "tipo": "receita",
      "valor": 3270.16,
      "mes": "2027-08",
      "data": "2027-08-05",
      "descricao": "Salário Rafaela",
      "categoria": "Salário Rafaela",
      "formaPagamento": "pix",
      "responsavel": "Rafaela",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_258",
      "tipo": "receita",
      "valor": 20.45,
      "mes": "2027-08",
      "data": "2027-08-10",
      "descricao": "Mimi (Receita Extra)",
      "categoria": "Outros",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_259",
      "tipo": "despesa",
      "valor": 968.08,
      "mes": "2027-08",
      "data": "2027-08-10",
      "descricao": "Aluguel do Apartamento",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_260",
      "tipo": "despesa",
      "valor": 570,
      "mes": "2027-08",
      "data": "2027-08-10",
      "descricao": "Condomínio Residencial",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_261",
      "tipo": "despesa",
      "valor": 350,
      "mes": "2027-08",
      "data": "2027-08-15",
      "descricao": "Claro Celular / Fibra Óptica",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_262",
      "tipo": "despesa",
      "valor": 280,
      "mes": "2027-08",
      "data": "2027-08-12",
      "descricao": "Enel Energia Elétrica",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_263",
      "tipo": "despesa",
      "valor": 90,
      "mes": "2027-08",
      "data": "2027-08-14",
      "descricao": "Sabesp Água",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_264",
      "tipo": "despesa",
      "valor": 42,
      "mes": "2027-08",
      "data": "2027-08-18",
      "descricao": "Sueli",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_265",
      "tipo": "despesa",
      "valor": 97.6,
      "mes": "2027-08",
      "data": "2027-08-20",
      "descricao": "DAS MEI",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_266",
      "tipo": "despesa",
      "valor": 150,
      "mes": "2027-08",
      "data": "2027-08-08",
      "descricao": "Areia Higiênica dos Gatos",
      "categoria": "Pets / Gatos: Areia",
      "formaPagamento": "pix",
      "responsavel": "Gatos",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_267",
      "tipo": "despesa",
      "valor": 130,
      "mes": "2027-08",
      "data": "2027-08-09",
      "descricao": "Ração Premium dos Gatos",
      "categoria": "Pets / Gatos: Ração",
      "formaPagamento": "pix",
      "responsavel": "Gatos",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_268",
      "tipo": "despesa",
      "valor": 40,
      "mes": "2027-08",
      "data": "2027-08-07",
      "descricao": "Plano TV / Streaming",
      "categoria": "Lazer",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_269",
      "tipo": "despesa",
      "valor": 100,
      "mes": "2027-08",
      "data": "2027-08-16",
      "descricao": "Carro / Combustível",
      "categoria": "Transporte",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_270",
      "tipo": "despesa",
      "valor": 50,
      "mes": "2027-08",
      "data": "2027-08-22",
      "descricao": "Barbearia Victor",
      "categoria": "Saúde",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_271",
      "tipo": "despesa",
      "valor": 40.9,
      "mes": "2027-08",
      "data": "2027-08-05",
      "descricao": "Spotify Família",
      "categoria": "Lazer",
      "formaPagamento": "c_san",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_272",
      "tipo": "despesa",
      "valor": 55,
      "mes": "2027-08",
      "data": "2027-08-06",
      "descricao": "PlayStation Plus Victor",
      "categoria": "Lazer",
      "formaPagamento": "c_san",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_273",
      "tipo": "despesa",
      "valor": 232.52,
      "mes": "2027-08",
      "data": "2027-08-10",
      "descricao": "Fatura Mercado Pago (Compras & Parcelas)",
      "categoria": "Cartão de Crédito",
      "formaPagamento": "c_mp",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_274",
      "tipo": "receita",
      "valor": 2300,
      "mes": "2027-09",
      "data": "2027-09-05",
      "descricao": "Salário Victor",
      "categoria": "Salário Victor",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_275",
      "tipo": "receita",
      "valor": 3270.16,
      "mes": "2027-09",
      "data": "2027-09-05",
      "descricao": "Salário Rafaela",
      "categoria": "Salário Rafaela",
      "formaPagamento": "pix",
      "responsavel": "Rafaela",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_276",
      "tipo": "receita",
      "valor": 20.45,
      "mes": "2027-09",
      "data": "2027-09-10",
      "descricao": "Mimi (Receita Extra)",
      "categoria": "Outros",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_277",
      "tipo": "despesa",
      "valor": 968.08,
      "mes": "2027-09",
      "data": "2027-09-10",
      "descricao": "Aluguel do Apartamento",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_278",
      "tipo": "despesa",
      "valor": 570,
      "mes": "2027-09",
      "data": "2027-09-10",
      "descricao": "Condomínio Residencial",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_279",
      "tipo": "despesa",
      "valor": 350,
      "mes": "2027-09",
      "data": "2027-09-15",
      "descricao": "Claro Celular / Fibra Óptica",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_280",
      "tipo": "despesa",
      "valor": 280,
      "mes": "2027-09",
      "data": "2027-09-12",
      "descricao": "Enel Energia Elétrica",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_281",
      "tipo": "despesa",
      "valor": 90,
      "mes": "2027-09",
      "data": "2027-09-14",
      "descricao": "Sabesp Água",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_282",
      "tipo": "despesa",
      "valor": 42,
      "mes": "2027-09",
      "data": "2027-09-18",
      "descricao": "Sueli",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_283",
      "tipo": "despesa",
      "valor": 97.6,
      "mes": "2027-09",
      "data": "2027-09-20",
      "descricao": "DAS MEI",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_284",
      "tipo": "despesa",
      "valor": 150,
      "mes": "2027-09",
      "data": "2027-09-08",
      "descricao": "Areia Higiênica dos Gatos",
      "categoria": "Pets / Gatos: Areia",
      "formaPagamento": "pix",
      "responsavel": "Gatos",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_285",
      "tipo": "despesa",
      "valor": 130,
      "mes": "2027-09",
      "data": "2027-09-09",
      "descricao": "Ração Premium dos Gatos",
      "categoria": "Pets / Gatos: Ração",
      "formaPagamento": "pix",
      "responsavel": "Gatos",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_286",
      "tipo": "despesa",
      "valor": 40,
      "mes": "2027-09",
      "data": "2027-09-07",
      "descricao": "Plano TV / Streaming",
      "categoria": "Lazer",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_287",
      "tipo": "despesa",
      "valor": 100,
      "mes": "2027-09",
      "data": "2027-09-16",
      "descricao": "Carro / Combustível",
      "categoria": "Transporte",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_288",
      "tipo": "despesa",
      "valor": 50,
      "mes": "2027-09",
      "data": "2027-09-22",
      "descricao": "Barbearia Victor",
      "categoria": "Saúde",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_289",
      "tipo": "despesa",
      "valor": 40.9,
      "mes": "2027-09",
      "data": "2027-09-05",
      "descricao": "Spotify Família",
      "categoria": "Lazer",
      "formaPagamento": "c_san",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_290",
      "tipo": "despesa",
      "valor": 55,
      "mes": "2027-09",
      "data": "2027-09-06",
      "descricao": "PlayStation Plus Victor",
      "categoria": "Lazer",
      "formaPagamento": "c_san",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_291",
      "tipo": "despesa",
      "valor": 232.52,
      "mes": "2027-09",
      "data": "2027-09-10",
      "descricao": "Fatura Mercado Pago (Compras & Parcelas)",
      "categoria": "Cartão de Crédito",
      "formaPagamento": "c_mp",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_292",
      "tipo": "receita",
      "valor": 2300,
      "mes": "2027-10",
      "data": "2027-10-05",
      "descricao": "Salário Victor",
      "categoria": "Salário Victor",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_293",
      "tipo": "receita",
      "valor": 3270.16,
      "mes": "2027-10",
      "data": "2027-10-05",
      "descricao": "Salário Rafaela",
      "categoria": "Salário Rafaela",
      "formaPagamento": "pix",
      "responsavel": "Rafaela",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_294",
      "tipo": "receita",
      "valor": 20.45,
      "mes": "2027-10",
      "data": "2027-10-10",
      "descricao": "Mimi (Receita Extra)",
      "categoria": "Outros",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_295",
      "tipo": "despesa",
      "valor": 968.08,
      "mes": "2027-10",
      "data": "2027-10-10",
      "descricao": "Aluguel do Apartamento",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_296",
      "tipo": "despesa",
      "valor": 570,
      "mes": "2027-10",
      "data": "2027-10-10",
      "descricao": "Condomínio Residencial",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_297",
      "tipo": "despesa",
      "valor": 350,
      "mes": "2027-10",
      "data": "2027-10-15",
      "descricao": "Claro Celular / Fibra Óptica",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_298",
      "tipo": "despesa",
      "valor": 280,
      "mes": "2027-10",
      "data": "2027-10-12",
      "descricao": "Enel Energia Elétrica",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_299",
      "tipo": "despesa",
      "valor": 90,
      "mes": "2027-10",
      "data": "2027-10-14",
      "descricao": "Sabesp Água",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_300",
      "tipo": "despesa",
      "valor": 42,
      "mes": "2027-10",
      "data": "2027-10-18",
      "descricao": "Sueli",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_301",
      "tipo": "despesa",
      "valor": 97.6,
      "mes": "2027-10",
      "data": "2027-10-20",
      "descricao": "DAS MEI",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_302",
      "tipo": "despesa",
      "valor": 150,
      "mes": "2027-10",
      "data": "2027-10-08",
      "descricao": "Areia Higiênica dos Gatos",
      "categoria": "Pets / Gatos: Areia",
      "formaPagamento": "pix",
      "responsavel": "Gatos",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_303",
      "tipo": "despesa",
      "valor": 130,
      "mes": "2027-10",
      "data": "2027-10-09",
      "descricao": "Ração Premium dos Gatos",
      "categoria": "Pets / Gatos: Ração",
      "formaPagamento": "pix",
      "responsavel": "Gatos",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_304",
      "tipo": "despesa",
      "valor": 40,
      "mes": "2027-10",
      "data": "2027-10-07",
      "descricao": "Plano TV / Streaming",
      "categoria": "Lazer",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_305",
      "tipo": "despesa",
      "valor": 100,
      "mes": "2027-10",
      "data": "2027-10-16",
      "descricao": "Carro / Combustível",
      "categoria": "Transporte",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_306",
      "tipo": "despesa",
      "valor": 50,
      "mes": "2027-10",
      "data": "2027-10-22",
      "descricao": "Barbearia Victor",
      "categoria": "Saúde",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_307",
      "tipo": "despesa",
      "valor": 40.9,
      "mes": "2027-10",
      "data": "2027-10-05",
      "descricao": "Spotify Família",
      "categoria": "Lazer",
      "formaPagamento": "c_san",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_308",
      "tipo": "despesa",
      "valor": 55,
      "mes": "2027-10",
      "data": "2027-10-06",
      "descricao": "PlayStation Plus Victor",
      "categoria": "Lazer",
      "formaPagamento": "c_san",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_309",
      "tipo": "despesa",
      "valor": 126.09,
      "mes": "2027-10",
      "data": "2027-10-10",
      "descricao": "Fatura Mercado Pago (Compras & Parcelas)",
      "categoria": "Cartão de Crédito",
      "formaPagamento": "c_mp",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_310",
      "tipo": "receita",
      "valor": 2300,
      "mes": "2027-11",
      "data": "2027-11-05",
      "descricao": "Salário Victor",
      "categoria": "Salário Victor",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_311",
      "tipo": "receita",
      "valor": 3270.16,
      "mes": "2027-11",
      "data": "2027-11-05",
      "descricao": "Salário Rafaela",
      "categoria": "Salário Rafaela",
      "formaPagamento": "pix",
      "responsavel": "Rafaela",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_312",
      "tipo": "receita",
      "valor": 20.45,
      "mes": "2027-11",
      "data": "2027-11-10",
      "descricao": "Mimi (Receita Extra)",
      "categoria": "Outros",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_313",
      "tipo": "despesa",
      "valor": 968.08,
      "mes": "2027-11",
      "data": "2027-11-10",
      "descricao": "Aluguel do Apartamento",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_314",
      "tipo": "despesa",
      "valor": 570,
      "mes": "2027-11",
      "data": "2027-11-10",
      "descricao": "Condomínio Residencial",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_315",
      "tipo": "despesa",
      "valor": 350,
      "mes": "2027-11",
      "data": "2027-11-15",
      "descricao": "Claro Celular / Fibra Óptica",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_316",
      "tipo": "despesa",
      "valor": 280,
      "mes": "2027-11",
      "data": "2027-11-12",
      "descricao": "Enel Energia Elétrica",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_317",
      "tipo": "despesa",
      "valor": 90,
      "mes": "2027-11",
      "data": "2027-11-14",
      "descricao": "Sabesp Água",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_318",
      "tipo": "despesa",
      "valor": 42,
      "mes": "2027-11",
      "data": "2027-11-18",
      "descricao": "Sueli",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_319",
      "tipo": "despesa",
      "valor": 97.6,
      "mes": "2027-11",
      "data": "2027-11-20",
      "descricao": "DAS MEI",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_320",
      "tipo": "despesa",
      "valor": 150,
      "mes": "2027-11",
      "data": "2027-11-08",
      "descricao": "Areia Higiênica dos Gatos",
      "categoria": "Pets / Gatos: Areia",
      "formaPagamento": "pix",
      "responsavel": "Gatos",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_321",
      "tipo": "despesa",
      "valor": 130,
      "mes": "2027-11",
      "data": "2027-11-09",
      "descricao": "Ração Premium dos Gatos",
      "categoria": "Pets / Gatos: Ração",
      "formaPagamento": "pix",
      "responsavel": "Gatos",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_322",
      "tipo": "despesa",
      "valor": 40,
      "mes": "2027-11",
      "data": "2027-11-07",
      "descricao": "Plano TV / Streaming",
      "categoria": "Lazer",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_323",
      "tipo": "despesa",
      "valor": 100,
      "mes": "2027-11",
      "data": "2027-11-16",
      "descricao": "Carro / Combustível",
      "categoria": "Transporte",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_324",
      "tipo": "despesa",
      "valor": 50,
      "mes": "2027-11",
      "data": "2027-11-22",
      "descricao": "Barbearia Victor",
      "categoria": "Saúde",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_325",
      "tipo": "despesa",
      "valor": 180,
      "mes": "2027-11",
      "data": "2027-11-20",
      "descricao": "Licenciamento do Veículo",
      "categoria": "Transporte",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_326",
      "tipo": "despesa",
      "valor": 40.9,
      "mes": "2027-11",
      "data": "2027-11-05",
      "descricao": "Spotify Família",
      "categoria": "Lazer",
      "formaPagamento": "c_san",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_327",
      "tipo": "despesa",
      "valor": 55,
      "mes": "2027-11",
      "data": "2027-11-06",
      "descricao": "PlayStation Plus Victor",
      "categoria": "Lazer",
      "formaPagamento": "c_san",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_328",
      "tipo": "despesa",
      "valor": 69.44,
      "mes": "2027-11",
      "data": "2027-11-10",
      "descricao": "Fatura Mercado Pago (Compras & Parcelas)",
      "categoria": "Cartão de Crédito",
      "formaPagamento": "c_mp",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_329",
      "tipo": "receita",
      "valor": 2300,
      "mes": "2027-12",
      "data": "2027-12-05",
      "descricao": "Salário Victor",
      "categoria": "Salário Victor",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_330",
      "tipo": "receita",
      "valor": 3270.16,
      "mes": "2027-12",
      "data": "2027-12-05",
      "descricao": "Salário Rafaela",
      "categoria": "Salário Rafaela",
      "formaPagamento": "pix",
      "responsavel": "Rafaela",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_331",
      "tipo": "receita",
      "valor": 20.45,
      "mes": "2027-12",
      "data": "2027-12-10",
      "descricao": "Mimi (Receita Extra)",
      "categoria": "Outros",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_332",
      "tipo": "despesa",
      "valor": 968.08,
      "mes": "2027-12",
      "data": "2027-12-10",
      "descricao": "Aluguel do Apartamento",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_333",
      "tipo": "despesa",
      "valor": 570,
      "mes": "2027-12",
      "data": "2027-12-10",
      "descricao": "Condomínio Residencial",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_334",
      "tipo": "despesa",
      "valor": 350,
      "mes": "2027-12",
      "data": "2027-12-15",
      "descricao": "Claro Celular / Fibra Óptica",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_335",
      "tipo": "despesa",
      "valor": 280,
      "mes": "2027-12",
      "data": "2027-12-12",
      "descricao": "Enel Energia Elétrica",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_336",
      "tipo": "despesa",
      "valor": 90,
      "mes": "2027-12",
      "data": "2027-12-14",
      "descricao": "Sabesp Água",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_337",
      "tipo": "despesa",
      "valor": 42,
      "mes": "2027-12",
      "data": "2027-12-18",
      "descricao": "Sueli",
      "categoria": "Moradia",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_338",
      "tipo": "despesa",
      "valor": 97.6,
      "mes": "2027-12",
      "data": "2027-12-20",
      "descricao": "DAS MEI",
      "categoria": "Contas de Consumo",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_339",
      "tipo": "despesa",
      "valor": 150,
      "mes": "2027-12",
      "data": "2027-12-08",
      "descricao": "Areia Higiênica dos Gatos",
      "categoria": "Pets / Gatos: Areia",
      "formaPagamento": "pix",
      "responsavel": "Gatos",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_340",
      "tipo": "despesa",
      "valor": 130,
      "mes": "2027-12",
      "data": "2027-12-09",
      "descricao": "Ração Premium dos Gatos",
      "categoria": "Pets / Gatos: Ração",
      "formaPagamento": "pix",
      "responsavel": "Gatos",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_341",
      "tipo": "despesa",
      "valor": 40,
      "mes": "2027-12",
      "data": "2027-12-07",
      "descricao": "Plano TV / Streaming",
      "categoria": "Lazer",
      "formaPagamento": "pix",
      "responsavel": "Casa",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_342",
      "tipo": "despesa",
      "valor": 100,
      "mes": "2027-12",
      "data": "2027-12-16",
      "descricao": "Carro / Combustível",
      "categoria": "Transporte",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_343",
      "tipo": "despesa",
      "valor": 50,
      "mes": "2027-12",
      "data": "2027-12-22",
      "descricao": "Barbearia Victor",
      "categoria": "Saúde",
      "formaPagamento": "pix",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_344",
      "tipo": "despesa",
      "valor": 40.9,
      "mes": "2027-12",
      "data": "2027-12-05",
      "descricao": "Spotify Família",
      "categoria": "Lazer",
      "formaPagamento": "c_san",
      "responsavel": "Casa",
      "lancadoPor": "Rafaela",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_345",
      "tipo": "despesa",
      "valor": 55,
      "mes": "2027-12",
      "data": "2027-12-06",
      "descricao": "PlayStation Plus Victor",
      "categoria": "Lazer",
      "formaPagamento": "c_san",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    },
    {
      "id": "tx_real_346",
      "tipo": "despesa",
      "valor": 69.44,
      "mes": "2027-12",
      "data": "2027-12-10",
      "descricao": "Fatura Mercado Pago (Compras & Parcelas)",
      "categoria": "Cartão de Crédito",
      "formaPagamento": "c_mp",
      "responsavel": "Victor",
      "lancadoPor": "Victor",
      "parcelasTotal": 1,
      "parcelaAtual": 1
    }
  ]
};

// Contas e Pagamentos Recorrentes Padrão do Casal
const EMERGENCY_CATEGORY = 'Reserva de Emergência';
const EMERGENCY_DEFAULT_SUGGESTED = 100.00;

// Categorias Padrão do Sistema (Totalmente editáveis/renomeáveis pelo casal)
const DEFAULT_CATEGORIES = [
  { id: 'cat_reserva', name: 'Reserva de Emergência', icon: '🛡️', color: '#10b981', role: 'emergency' },
  { id: 'cat_cartao', name: 'Cartão de Crédito', icon: '💳', color: '#6366f1', role: 'cartao' },
  { id: 'cat_moradia', name: 'Moradia', icon: '🏠', color: '#0ea5e9', role: null },
  { id: 'cat_consumo', name: 'Contas de Consumo', icon: '💡', color: '#f59e0b', role: null },
  { id: 'cat_mercado', name: 'Mercado', icon: '🛒', color: '#22c55e', role: 'mercado' },
  { id: 'cat_fastfood', name: 'Fastfood / Delivery', icon: '🍔', color: '#f97316', role: 'delivery' },
  { id: 'cat_delivery', name: 'Delivery', icon: '🛵', color: '#fb923c', role: 'delivery' },
  { id: 'cat_compras_casa', name: 'Compras da Casa', icon: '🛋️', color: '#14b8a6', role: null },
  { id: 'cat_compras_pessoais', name: 'Compras Pessoais', icon: '👤', color: '#a855f7', role: null },
  { id: 'cat_pets', name: 'Pets / Gatos', icon: '🐾', color: '#ec4899', role: 'pets' },
  { id: 'cat_pets_racao', name: 'Pets / Gatos: Ração', icon: '🐱', color: '#f472b6', role: 'pets' },
  { id: 'cat_pets_areia', name: 'Pets / Gatos: Areia', icon: '🧼', color: '#db2777', role: 'pets' },
  { id: 'cat_pets_vet', name: 'Pets / Gatos: Veterinário', icon: '🩺', color: '#be185d', role: 'pets' },
  { id: 'cat_lazer', name: 'Lazer', icon: '🍿', color: '#8b5cf6', role: 'lazer' },
  { id: 'cat_transporte', name: 'Transporte', icon: '🚗', color: '#3b82f6', role: null },
  { id: 'cat_saude', name: 'Saúde', icon: '💊', color: '#ef4444', role: null },
  { id: 'cat_salario_victor', name: 'Salário Victor', icon: '💼', color: '#059669', role: 'receita' },
  { id: 'cat_salario_rafaela', name: 'Salário Rafaela', icon: '💼', color: '#0d9488', role: 'receita' },
  { id: 'cat_terceiros', name: 'Terceiros / Empréstimos', icon: '🤝', color: '#2563eb', role: 'terceiros' },
  { id: 'cat_outros', name: 'Outros', icon: '📦', color: '#64748b', role: 'outros' }
];

const CATEGORY_FALLBACK_COLORS = [
  '#10b981', '#06b6d4', '#f59e0b', '#f43f5e', '#8b5cf6',
  '#ec4899', '#3b82f6', '#14b8a6', '#84cc16', '#f97316',
  '#6366f1', '#ef4444', '#0ea5e9', '#a855f7', '#64748b'
];

const DEFAULT_RECURRING_BILLS = [
  {
    id: 'rec_reserva_emergencia',
    descricao: 'Reserva de Emergência',
    diaVencimento: 5,
    valor: EMERGENCY_DEFAULT_SUGGESTED,
    categoria: EMERGENCY_CATEGORY,
    responsavel: 'Casa',
    formaPagamento: 'pix',
    ativo: true
  },
  {
    id: 'rec_aluguel',
    descricao: 'Aluguel do Apartamento',
    diaVencimento: 10,
    valor: 968.08,
    categoria: 'Moradia',
    responsavel: 'Casa',
    formaPagamento: 'pix',
    ativo: true
  },
  {
    id: 'rec_condominio',
    descricao: 'Condomínio Residencial',
    diaVencimento: 10,
    valor: 570.00,
    categoria: 'Moradia',
    responsavel: 'Casa',
    formaPagamento: 'pix',
    ativo: true
  },
  {
    id: 'rec_enel',
    descricao: 'Enel Energia Elétrica',
    diaVencimento: 12,
    valor: 280.00,
    categoria: 'Contas de Consumo',
    responsavel: 'Casa',
    formaPagamento: 'pix',
    ativo: true
  },
  {
    id: 'rec_sabesp',
    descricao: 'Sabesp Água',
    diaVencimento: 14,
    valor: 90.00,
    categoria: 'Contas de Consumo',
    responsavel: 'Casa',
    formaPagamento: 'pix',
    ativo: true
  },
  {
    id: 'rec_claro',
    descricao: 'Claro Celular / Fibra Óptica',
    diaVencimento: 15,
    valor: 350.00,
    categoria: 'Contas de Consumo',
    responsavel: 'Casa',
    formaPagamento: 'pix',
    ativo: true
  },
  {
    id: 'rec_sueli',
    descricao: 'Sueli (Diarista / Faxina)',
    diaVencimento: 18,
    valor: 42.00,
    categoria: 'Moradia',
    responsavel: 'Casa',
    formaPagamento: 'pix',
    ativo: true
  },
  {
    id: 'rec_das_mei',
    descricao: 'DAS MEI Victor',
    diaVencimento: 20,
    valor: 97.60,
    categoria: 'Contas de Consumo',
    responsavel: 'Victor',
    formaPagamento: 'pix',
    ativo: true
  },
  {
    id: 'rec_racao_gatos',
    descricao: 'Ração dos 5 Gatos (Pacotão Atacado)',
    diaVencimento: 5,
    valor: 120.00,
    categoria: 'Pets / Gatos',
    responsavel: 'Gatos',
    formaPagamento: 'pix',
    ativo: true
  },
  {
    id: 'rec_areia_gatos',
    descricao: 'Areia Higiênica dos Gatos',
    diaVencimento: 10,
    valor: 60.00,
    categoria: 'Pets / Gatos',
    responsavel: 'Gatos',
    formaPagamento: 'pix',
    ativo: true
  },
  {
    id: 'rec_fat_mp',
    cardId: 'c_mp',
    descricao: 'Fatura Mercado Pago (Victor)',
    diaVencimento: 10,
    valor: 646.19,
    categoria: 'Cartão de Crédito',
    responsavel: 'Victor',
    formaPagamento: 'c_mp',
    ativo: true
  },
  {
    id: 'rec_fat_san',
    cardId: 'c_san',
    descricao: 'Fatura Cartão Santander (Victor)',
    diaVencimento: 15,
    valor: 450.00,
    categoria: 'Cartão de Crédito',
    responsavel: 'Victor',
    formaPagamento: 'c_san',
    ativo: true
  },
  {
    id: 'rec_fat_pan',
    cardId: 'c_pan',
    descricao: 'Fatura Cartão Pan / BMG (Rafaela)',
    diaVencimento: 15,
    valor: 350.00,
    categoria: 'Cartão de Crédito',
    responsavel: 'Rafaela',
    formaPagamento: 'c_pan',
    ativo: true
  }
];

// Vincula a lista de contas padrão ao banco padrão
DEFAULT_DATABASE.recurringBills = DEFAULT_RECURRING_BILLS;

/**
 * Calcula o mês operacional padrão da aplicação.
 * REGRA DO CASAL: A partir do dia 27, o ciclo financeiro avança automaticamente para o mês seguinte!
 */
function getOperationalMonth() {
  const now = new Date();
  let year = now.getFullYear();
  let month = now.getMonth() + 1; // 1 a 12
  const day = now.getDate();

  // A partir do dia 27, o ciclo financeiro avança para o mês seguinte!
  if (day >= 27) {
    month += 1;
    if (month > 12) {
      month = 1;
      year += 1;
    }
  }

  const padMonth = String(month).padStart(2, '0');
  const targetId = `${year}-${padMonth}`;

  const found = MONTHS_LIST.find((m) => m.id === targetId);
  if (found) {
    return targetId;
  }
  if (targetId > MONTHS_LIST[MONTHS_LIST.length - 1].id) {
    return MONTHS_LIST[MONTHS_LIST.length - 1].id;
  }
  return MONTHS_LIST[0].id;
}

// Variáveis de Estado da Aplicação
let dbState = null;
let currentMonth = getOperationalMonth();
let currentUser = 'Victor';
let enteredPin = '';
let currentTab = 'dashboard';
let currentPaymentsFilter = 'all';
let categoryChartInstance = null;
let analyticsChartInstance = null;
let analyticsRevExpChartInstance = null;
let analyticsChartType = 'doughnut'; // 'doughnut' | 'bar'
let analyticsViewMode = 'categorias'; // 'categorias' | 'receita_despesa' | 'victor_rafa' | 'forma_pagamento'
let analyticsFilterType = 'despesa'; // 'despesa' | 'receita' | 'all'
let analyticsFilterStatus = 'all';
let analyticsFilterResp = 'all';
let cameFromAnalytics = false;
let pendingDeleteCategoryId = null;
let firestoreDb = null;
let firestoreUnsubscribe = null;
let isSyncingToCloud = false;
let pendingFixedReplicateAction = null;
let simulationScenario = [];
let simLastEditedField = 'total';


// ============================================================
// 1.5 UTILITÁRIOS DE CÁLCULO, DECIMAIS, DATAS E CONTAS FIXAS
// ============================================================

/**
 * Converte valores numéricos com vírgula ou ponto (ex: "968,08", "968.08", "1.250,50") para float preciso
 */
function parseDecimalBR(rawVal) {
  if (rawVal === null || rawVal === undefined) return NaN;
  if (typeof rawVal === 'number') return isNaN(rawVal) ? NaN : Math.round(rawVal * 100) / 100;
  let str = String(rawVal).replace(/R\$/gi, '').replace(/\s+/g, '').trim();
  if (!str) return NaN;

  const hasComma = str.includes(',');
  const hasDot = str.includes('.');

  if (hasComma && hasDot) {
    if (str.lastIndexOf(',') > str.lastIndexOf('.')) {
      str = str.replace(/\./g, '').replace(',', '.');
    } else {
      str = str.replace(/,/g, '');
    }
  } else if (hasComma) {
    str = str.replace(',', '.');
  } else if (hasDot && (str.match(/\./g) || []).length > 1) {
    str = str.replace(/\./g, '');
  }

  const num = parseFloat(str);
  return isNaN(num) ? NaN : Math.round(num * 100) / 100;
}

/**
 * Formata um número para edição com vírgula decimal (ex: 968.08 -> "968,08")
 */
function formatInputDecimalBR(val) {
  const num = parseFloat(val);
  if (isNaN(num)) return '';
  return num.toFixed(2).replace('.', ',');
}

/**
 * Monta uma data YYYY-MM-DD válida para um mês específico, ajustando dias acima do fim do mês (ex: 31 em Fev -> 28/29)
 */
function buildDateForMonth(monthId, day) {
  const safeMonth = (monthId && monthId.includes('-')) ? monthId : currentMonth;
  const parts = safeMonth.split('-');
  const year = parseInt(parts[0], 10) || new Date().getFullYear();
  const monthNum = parseInt(parts[1], 10) || (new Date().getMonth() + 1);
  const maxDay = new Date(year, monthNum, 0).getDate();
  const clampedDay = Math.min(Math.max(parseInt(day, 10) || 10, 1), maxDay);
  return `${year}-${String(monthNum).padStart(2, '0')}-${String(clampedDay).padStart(2, '0')}`;
}

/**
 * Retorna a data de vencimento efetiva de uma transação
 */
function getTransactionDueDate(tx) {
  if (!tx) return new Date().toISOString().split('T')[0];
  return tx.dataVencimento || tx.data || buildDateForMonth(tx.mes || currentMonth, 10);
}

/**
 * Retorna os dados efetivos de uma conta fixa para um mês específico (considerando sobrescritas mensais)
 */
function getEffectiveRecurringBill(bill, monthId) {
  if (!bill) return null;
  const override = bill.monthlyOverrides && bill.monthlyOverrides[monthId];
  if (!override) return { ...bill, hasMonthlyOverride: false };
  return {
    ...bill,
    ...override,
    id: bill.id,
    hasMonthlyOverride: true
  };
}

/**
 * Helpers centralizados de cartões (Ativos, Pausados e Vínculo com Transações/Contas)
 */
function getAllCardIds() {
  return new Set((dbState?.cards || []).map((c) => c.id));
}

function getActiveCardIds() {
  return new Set((dbState?.cards || []).filter((c) => c.status === 'ativo').map((c) => c.id));
}

function getPausedCardIds() {
  return new Set((dbState?.cards || []).filter((c) => c.status === 'pausado').map((c) => c.id));
}

function normalizeTextSimple(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function inferCardIdFromDescription(desc) {
  const norm = normalizeTextSimple(desc);
  if (!norm || !norm.includes('fatura')) return null;

  const cards = dbState?.cards || [];
  // 1. Correspondência direta pelo nome do cartão (mais específico primeiro)
  const sortedCards = [...cards].sort((a, b) => (b.nome || '').length - (a.nome || '').length);
  for (const c of sortedCards) {
    const cName = normalizeTextSimple(c.nome);
    if (cName && norm.includes(cName)) return c.id;
    // Palavras-chave principais (ex: "Pan / BMG" -> "pan", "bmg"; "Nubank (Cartão...)" -> "nubank")
    const primaryToken = cName.split(/[\s/(]+/)[0];
    if (primaryToken && primaryToken.length >= 3 && norm.includes(primaryToken)) {
      return c.id;
    }
  }
  return null;
}

function getRecurringBillCardId(bill) {
  if (!bill) return null;
  const allCardIds = getAllCardIds();
  if (bill.cardId && allCardIds.has(bill.cardId)) return bill.cardId;
  if (bill.formaPagamento && allCardIds.has(bill.formaPagamento)) return bill.formaPagamento;

  const legacyMap = {
    rec_fat_mp: 'c_mp',
    rec_fat_san: 'c_san',
    rec_fat_pan: 'c_pan',
    rec_fat_picpay: 'c_picpay'
  };
  if (legacyMap[bill.id] && allCardIds.has(legacyMap[bill.id])) {
    return legacyMap[bill.id];
  }

  return inferCardIdFromDescription(bill.descricao);
}

function getLinkedCardId(tx) {
  if (!tx) return null;
  if (tx.adiantamentoRole === 'origem' || tx.tipo === 'adiantamento_cartao') return null;
  const allCardIds = getAllCardIds();
  if (tx.formaPagamento && (allCardIds.has(tx.formaPagamento) || String(tx.formaPagamento).startsWith('c_'))) {
    return tx.formaPagamento;
  }
  if (tx.tipo === 'terceiros' && tx.terceiroModo === 'abater_cartao' && tx.terceiroCartaoId) {
    return tx.terceiroCartaoId;
  }
  if (tx.tipo === 'despesa') {
    if (tx.recurringBillId) {
      const recBill = (dbState?.recurringBills || []).find((b) => b.id === tx.recurringBillId);
      const fromBill = getRecurringBillCardId(recBill);
      if (fromBill) return fromBill;
    }
    const inferred = inferCardIdFromDescription(tx.descricao);
    if (inferred) return inferred;
  }
  return null;
}

function isPausedCardTransaction(tx, pausedCardIdsSet = null) {
  if (!tx) return false;
  const pausedIds = pausedCardIdsSet || getPausedCardIds();
  if (pausedIds.size === 0) return false;

  if (tx.tipo === 'despesa') {
    const linkedCardId = getLinkedCardId(tx);
    return !!(linkedCardId && pausedIds.has(linkedCardId));
  }
  if (tx.tipo === 'terceiros' && tx.terceiroModo === 'abater_cartao') {
    const targetCardId = tx.terceiroCartaoId || getLinkedCardId(tx);
    return !!(targetCardId && pausedIds.has(targetCardId));
  }
  if (tx.tipo === 'adiantamento_cartao') {
    const targetCardId = tx.adiantamentoCartaoId;
    return !!(targetCardId && pausedIds.has(targetCardId));
  }
  return false;
}

/**
 * Repara vínculos de cartões em transações e contas recorrentes para garantir sincronia total Cartões <-> Extrato
 */
function normalizeCardLinksInDatabase() {
  if (!dbState) return false;
  let changed = false;
  const allCardIds = getAllCardIds();

  if (Array.isArray(dbState.recurringBills)) {
    dbState.recurringBills.forEach((b) => {
      const linkedCardId = getRecurringBillCardId(b);
      if (linkedCardId && allCardIds.has(linkedCardId)) {
        if (b.cardId !== linkedCardId) {
          b.cardId = linkedCardId;
          changed = true;
        }
        if (b.formaPagamento !== linkedCardId) {
          b.formaPagamento = linkedCardId;
          changed = true;
        }
        if (!b.categoria || b.categoria === 'Outros') {
          b.categoria = 'Cartão de Crédito';
          changed = true;
        }
      }
    });
  }

  if (Array.isArray(dbState.transactions)) {
    dbState.transactions.forEach((tx) => {
      if (tx.tipo === 'despesa') {
        const linkedCardId = getLinkedCardId(tx);
        if (linkedCardId && allCardIds.has(linkedCardId) && tx.formaPagamento !== linkedCardId) {
          tx.formaPagamento = linkedCardId;
          changed = true;
        }
      }
    });
  }

  return changed;
}

/**
 * Verifica se uma transação corresponde a uma conta fixa (por ID, cartão vinculado ou descrição)
 */
function txMatchesRecurringBill(tx, bill, prevDesc = null) {
  if (!tx || !bill) return false;
  if (tx.tipo !== 'despesa') return false;

  // Se a conta recorrente é vinculada a um cartão específico, faz correspondência estrita por cardId
  const billCardId = getRecurringBillCardId(bill);
  if (billCardId) {
    const txCardId = getLinkedCardId(tx);
    return !!(txCardId && txCardId === billCardId);
  }

  // Se a transação é de cartão, não casa com conta fixa não-cartão
  if (getLinkedCardId(tx)) return false;

  if (tx.recurringBillId && tx.recurringBillId === bill.id) return true;

  // Reserva de Emergência casa pela categoria oficial
  if ((bill.id === 'rec_reserva_emergencia' || isEmergencyCategory(bill.categoria)) && isEmergencyCategory(tx.categoria)) {
    return true;
  }

  const txDesc = normalizeTextSimple(tx.descricao);
  const candidates = [bill.descricao, prevDesc]
    .filter(Boolean)
    .map((s) => normalizeTextSimple(s));

  return candidates.some((bDesc) => {
    if (!bDesc || !txDesc) return false;
    if (txDesc === bDesc) return true;
    // Evita falsos positivos com prefixos genéricos como "fatura " ou "conta "
    if (bDesc.startsWith('fatura ') || bDesc.startsWith('conta ')) {
      return txDesc.includes(bDesc) || bDesc.includes(txDesc);
    }
    // Casa nos dois sentidos quando o nome mais curto tem pelo menos 4 caracteres (ex: "sueli" <-> "sueli (diarista / faxina)", "das mei" <-> "das mei victor")
    if (txDesc.length >= 4 && bDesc.includes(txDesc)) return true;
    if (bDesc.length >= 4 && txDesc.includes(bDesc)) return true;
    if (bDesc.length >= 6 && txDesc.includes(bDesc.slice(0, 8))) return true;

    // Casos específicos de Pets (Ração / Areia dos Gatos)
    if (bDesc.includes('racao') && txDesc.includes('racao')) return true;
    if (bDesc.includes('areia') && txDesc.includes('areia')) return true;
    return false;
  });
}

/**
 * Encontra a transação correspondente a uma conta fixa em determinado mês
 */
function findMatchingTxForBill(bill, monthId, prevDesc = null) {
  if (!dbState || !Array.isArray(dbState.transactions)) return null;
  return dbState.transactions.find(
    (tx) => tx.mes === monthId && txMatchesRecurringBill(tx, bill, prevDesc)
  ) || null;
}

/**
 * Identifica se uma transação do Extrato é uma conta fixa / recorrente (presente em vários meses ou vinculada a recurringBills)
 */
function isFixedBillTransaction(tx) {
  if (!tx || !dbState) return false;
  if (tx.parcelaId || (tx.parcelasTotal && tx.parcelasTotal > 1)) return false;

  // Séries explicitamente lançadas como Valor Recorrente (com mais de 1 mês no grupo)
  if (tx.recorrenciaId) {
    const groupCount = (dbState.transactions || []).filter((t) => t.recorrenciaId === tx.recorrenciaId).length;
    if (groupCount >= 2) return true;
  }

  // Faturas e compras avulsas de cartão são gerenciadas por mês/cartão e não devem disparar replicação cega de conta fixa
  if (getLinkedCardId(tx)) return false;

  if (tx.recurringBillId) return true;

  const matchedBill = (dbState.recurringBills || []).find((b) => txMatchesRecurringBill(tx, b));
  if (matchedBill) return true;

  const normDesc = (tx.descricao || '').toLowerCase().trim();
  if (!normDesc) return false;

  const sameDescMonths = new Set(
    (dbState.transactions || [])
      .filter((t) => t.tipo === tx.tipo && (t.descricao || '').toLowerCase().trim() === normDesc && !t.parcelaId)
      .map((t) => t.mes)
  );
  return sameDescMonths.size >= 2;
}

/**
 * Calcula resumo líquido da fatura de um cartão em um mês considerando abatimentos de terceiros
 */
function getCardNetSummary(cardId, monthId) {
  const txs = (dbState?.transactions || []).filter((tx) => tx.mes === monthId);
  const cardTxs = txs.filter((tx) => tx.tipo === 'despesa' && getLinkedCardId(tx) === cardId);
  const deductionTxs = txs.filter(
    (tx) =>
      tx.tipo === 'terceiros' &&
      tx.terceiroModo === 'abater_cartao' &&
      (tx.terceiroCartaoId === cardId || (!tx.terceiroCartaoId && tx.formaPagamento === cardId))
  );

  const advanceTxs = txs.filter(
    (tx) =>
      tx.tipo === 'adiantamento_cartao' &&
      tx.adiantamentoRole === 'destino' &&
      tx.adiantamentoCartaoId === cardId
  );

  const gross = cardTxs.reduce((acc, tx) => acc + (parseFloat(tx.valor) || 0), 0);
  const deductions = deductionTxs.reduce((acc, tx) => acc + (parseFloat(tx.valor) || 0), 0);
  const advances = advanceTxs.reduce((acc, tx) => acc + (parseFloat(tx.valor) || 0), 0);
  const net = Math.max(0, Math.round((gross - deductions - advances) * 100) / 100);

  return { gross, deductions, advances, net, cardTxs, deductionTxs, advanceTxs };
}

/**
 * Retorna as transações operacionais de um mês (excluindo despesas e abatimentos de cartões pausados no Cofre)
 */
function getTransactionsForMonth(monthId = currentMonth) {
  const allMonthTxs = (dbState?.transactions || []).filter((tx) => tx.mes === monthId);
  const pausedCardIds = new Set((dbState?.cards || []).filter((c) => c.status === 'pausado').map((c) => c.id));
  return allMonthTxs.filter((tx) => !isPausedCardTransaction(tx, pausedCardIds));
}

/**
 * Fonte única de cálculo financeiro mensal (Dashboard, Extrato, Simulador, Excel e Assistente IA)
 * Cartões pausados ficam 100% isolados no Cofre e NÃO entram nas cobranças ou no Saldo Livre.
 */
function getMonthFinancialTotals(monthId) {
  const allMonthTxs = (dbState?.transactions || []).filter((tx) => tx.mes === monthId);
  const allCards = dbState?.cards || [];
  const activeCards = allCards.filter((c) => c.status === 'ativo');
  const activeCardIds = new Set(activeCards.map((c) => c.id));
  const pausedCardIds = new Set(allCards.filter((c) => c.status === 'pausado').map((c) => c.id));
  const allCardIds = new Set(allCards.map((c) => c.id));

  // Transações operacionais do mês (excluindo despesas e abatimentos de cartões pausados no Cofre)
  const monthTxs = allMonthTxs.filter((tx) => !isPausedCardTransaction(tx, pausedCardIds));

  // Receita base (salários / receitas) + Terceiros marcados para "Somar na Receita Líquida"
  const receitaBase = monthTxs
    .filter((tx) => tx.tipo === 'receita')
    .reduce((acc, tx) => acc + (parseFloat(tx.valor) || 0), 0);

  const terceirosReceita = monthTxs
    .filter((tx) => tx.tipo === 'terceiros' && tx.terceiroModo === 'somar_receita')
    .reduce((acc, tx) => acc + (parseFloat(tx.valor) || 0), 0);

  const receitaLiquidaReal = receitaBase + terceirosReceita;

  // Contas Fixas + Variáveis (APENAS despesas fora de cartões — nunca absorve cartões pausados!)
  const contasFixasVariaveis = monthTxs
    .filter((tx) => {
      if (tx.tipo !== 'despesa') return false;
      const linkedCardId = getLinkedCardId(tx);
      return !linkedCardId && !allCardIds.has(tx.formaPagamento);
    })
    .reduce((acc, tx) => acc + (parseFloat(tx.valor) || 0), 0);

  // Cartões Ativos (Bruto, Abatimentos de Terceiros, Adiantamentos e Líquido)
  let cartoesBruto = 0;
  let terceirosAbateCartao = 0;
  let cartoesAdiantadosMes = 0;
  let cartoesAtivosMes = 0;

  activeCards.forEach((c) => {
    const summary = getCardNetSummary(c.id, monthId);
    cartoesBruto += summary.gross;
    terceirosAbateCartao += summary.deductions;
    cartoesAdiantadosMes += summary.advances || 0;
    cartoesAtivosMes += summary.net;
  });

  const adiantamentosEnviadosMes = monthTxs
    .filter((tx) => tx.tipo === 'despesa' && tx.adiantamentoRole === 'origem')
    .reduce((acc, tx) => acc + (parseFloat(tx.valor) || 0), 0);

  const saldoLivre = receitaLiquidaReal - contasFixasVariaveis - cartoesAtivosMes;

  return {
    monthTxs,
    allMonthTxs,
    activeCardIds,
    pausedCardIds,
    allCardIds,
    receitaBase,
    terceirosReceita,
    receitaLiquidaReal,
    contasFixasVariaveis,
    cartoesBruto,
    terceirosAbateCartao,
    cartoesAdiantadosMes,
    adiantamentosEnviadosMes,
    cartoesAtivosMes,
    saldoLivre
  };
}

/**
 * Retorna a configuração do sistema de Saldo Livre Acumulativo
 * Por padrão inicia ativo a partir do mês operacional atual ("começar por esse mês")
 */
function getCumulativeConfig() {
  if (!dbState) {
    return { enabled: true, startMonth: currentMonth };
  }
  if (!dbState.cumulativeConfig || typeof dbState.cumulativeConfig !== 'object') {
    dbState.cumulativeConfig = {
      enabled: true,
      startMonth: getOperationalMonth()
    };
  }
  if (!dbState.cumulativeConfig.startMonth) {
    dbState.cumulativeConfig.startMonth = getOperationalMonth();
  }
  return dbState.cumulativeConfig;
}

/**
 * Calcula o estado financeiro com Saldo Livre Acumulativo mês a mês até targetMonthId.
 * Regras:
 * - Começa a acumular a partir de cumulativeConfig.startMonth.
 * - Sobras (Saldo Livre positivo) acumulam para os meses seguintes.
 * - Se em um mês os gastos totais forem MAIORES que a receita própria, o valor necessário
 *   do Saldo Livre Acumulado entra automaticamente na receita para pagar as contas do mês.
 */
function getCumulativeFinancialState(targetMonthId, extraDeltaByMonth = null, forceEnabled = null) {
  const cfg = getCumulativeConfig();
  const isEnabled = forceEnabled !== null ? !!forceEnabled : !!cfg.enabled;
  const startMonth = cfg.startMonth || getOperationalMonth();

  const computeMonthCore = (mId) => {
    const t = getMonthFinancialTotals(mId);
    const d = (extraDeltaByMonth && extraDeltaByMonth[mId]) || null;
    const receitaPropria = d && d.receitaOverride !== undefined ? d.receitaOverride : t.receitaLiquidaReal;
    const contasFixas = (d && d.contasFixasOverride !== undefined ? d.contasFixasOverride : t.contasFixasVariaveis) + (d ? (d.simDebit || 0) : 0);
    const cartoesAtivos = (d && d.cartoesOverride !== undefined ? d.cartoesOverride : t.cartoesAtivosMes) + (d ? (d.simCredit || 0) : 0);
    const despesasTotal = Math.round((contasFixas + cartoesAtivos) * 100) / 100;
    const saldoProprio = Math.round((receitaPropria - despesasTotal) * 100) / 100;
    return { t, receitaPropria, contasFixas, cartoesAtivos, despesasTotal, saldoProprio };
  };

  if (!isEnabled || !startMonth || targetMonthId < startMonth) {
    const core = computeMonthCore(targetMonthId);
    return {
      ...core.t,
      enabled: isEnabled,
      startMonth,
      isBeforeStart: !!(isEnabled && startMonth && targetMonthId < startMonth),
      receitaPropria: core.receitaPropria,
      contasFixasVariaveis: core.contasFixas,
      cartoesAtivosMes: core.cartoesAtivos,
      despesasTotal: core.despesasTotal,
      saldoProprio: core.saldoProprio,
      saldoAcumuladoAnterior: 0,
      usadoDaReserva: 0,
      receitaEfetiva: core.receitaPropria,
      saldoMesFinal: core.saldoProprio,
      saldoAcumuladoFinal: 0
    };
  }

  let carry = 0;
  let mCursor = startMonth;
  let safetyCounter = 0;

  while (mCursor <= targetMonthId && safetyCounter < 120) {
    safetyCounter++;
    const core = computeMonthCore(mCursor);
    const carryIn = Math.round(carry * 100) / 100;

    let usadoDaReserva = 0;
    let saldoAcumuladoFinal = carryIn;

    if (core.despesasTotal > core.receitaPropria) {
      const deficit = Math.round((core.despesasTotal - core.receitaPropria) * 100) / 100;
      usadoDaReserva = Math.round(Math.min(carryIn, deficit) * 100) / 100;
      saldoAcumuladoFinal = Math.round(Math.max(0, carryIn - usadoDaReserva) * 100) / 100;
    } else {
      saldoAcumuladoFinal = Math.round((carryIn + core.saldoProprio) * 100) / 100;
    }

    const receitaEfetiva = Math.round((core.receitaPropria + usadoDaReserva) * 100) / 100;
    const saldoMesFinal = Math.round((receitaEfetiva - core.despesasTotal) * 100) / 100;

    if (mCursor === targetMonthId) {
      return {
        ...core.t,
        enabled: true,
        startMonth,
        isBeforeStart: false,
        receitaPropria: core.receitaPropria,
        contasFixasVariaveis: core.contasFixas,
        cartoesAtivosMes: core.cartoesAtivos,
        despesasTotal: core.despesasTotal,
        saldoProprio: core.saldoProprio,
        saldoAcumuladoAnterior: carryIn,
        usadoDaReserva,
        receitaEfetiva,
        saldoMesFinal,
        saldoAcumuladoFinal
      };
    }

    carry = saldoAcumuladoFinal;
    mCursor = getNextMonthString(mCursor, 1);
  }

  const fallbackCore = computeMonthCore(targetMonthId);
  return {
    ...fallbackCore.t,
    enabled: true,
    startMonth,
    isBeforeStart: false,
    receitaPropria: fallbackCore.receitaPropria,
    contasFixasVariaveis: fallbackCore.contasFixas,
    cartoesAtivosMes: fallbackCore.cartoesAtivos,
    despesasTotal: fallbackCore.despesasTotal,
    saldoProprio: fallbackCore.saldoProprio,
    saldoAcumuladoAnterior: 0,
    usadoDaReserva: 0,
    receitaEfetiva: fallbackCore.receitaPropria,
    saldoMesFinal: fallbackCore.saldoProprio,
    saldoAcumuladoFinal: Math.max(0, fallbackCore.saldoProprio)
  };
}

/**
 * Atualiza a configuração de mês inicial / ativação do Saldo Livre Acumulativo
 */
window.onCumulativeConfigChange = function() {
  if (!dbState) return;
  const startSel = document.getElementById('cumulative-start-month');
  const toggleEl = document.getElementById('cumulative-enabled-toggle');

  const cfg = getCumulativeConfig();
  if (startSel && startSel.value) cfg.startMonth = startSel.value;
  if (toggleEl) cfg.enabled = !!toggleEl.checked;
  dbState.cumulativeConfig = cfg;

  saveDatabase(currentUser);
  const mObj = MONTHS_LIST.find((m) => m.id === cfg.startMonth);
  showToast(
    cfg.enabled
      ? `Saldo Livre Acumulado ativo a partir de ${mObj ? mObj.short : cfg.startMonth}!`
      : 'Saldo Livre Acumulado pausado.',
    'info'
  );
};

// ============================================================
// 3.65 GESTÃO DINÂMICA DE CATEGORIAS (RENOMEAR, CRIAR, EXCLUIR)
// ============================================================

function ensureCategoriesSetup() {
  if (!dbState) return false;
  let changed = false;

  if (!Array.isArray(dbState.categories) || dbState.categories.length === 0) {
    dbState.categories = JSON.parse(JSON.stringify(DEFAULT_CATEGORIES));
    changed = true;
  }

  // Garante campos básicos em todas as categorias existentes
  const existingLower = new Set();
  dbState.categories.forEach((cat, idx) => {
    if (!cat.id) {
      cat.id = `cat_custom_${Date.now()}_${idx}`;
      changed = true;
    }
    if (!cat.icon) {
      cat.icon = '🏷️';
      changed = true;
    }
    if (!cat.color) {
      cat.color = CATEGORY_FALLBACK_COLORS[idx % CATEGORY_FALLBACK_COLORS.length];
      changed = true;
    }
    if (cat.name) {
      existingLower.add(cat.name.trim().toLowerCase());
    }
  });

  // Descobre automaticamente quaisquer categorias já usadas em lançamentos ou contas fixas
  const discoveredNames = [];
  (dbState.transactions || []).forEach((tx) => {
    const n = (tx.categoria || '').trim();
    if (n && !existingLower.has(n.toLowerCase())) {
      existingLower.add(n.toLowerCase());
      discoveredNames.push(n);
    }
  });
  (dbState.recurringBills || []).forEach((bill) => {
    const n = (bill.categoria || '').trim();
    if (n && !existingLower.has(n.toLowerCase())) {
      existingLower.add(n.toLowerCase());
      discoveredNames.push(n);
    }
  });

  discoveredNames.forEach((name, i) => {
    const defMatch = DEFAULT_CATEGORIES.find((d) => d.name.toLowerCase() === name.toLowerCase());
    dbState.categories.push({
      id: defMatch ? defMatch.id : `cat_disc_${Date.now()}_${i}`,
      name,
      icon: defMatch ? defMatch.icon : '🏷️',
      color: defMatch ? defMatch.color : CATEGORY_FALLBACK_COLORS[(dbState.categories.length + i) % CATEGORY_FALLBACK_COLORS.length],
      role: defMatch ? defMatch.role : null
    });
    changed = true;
  });

  return changed;
}

function getAllCategories() {
  if (!dbState) return DEFAULT_CATEGORIES;
  if (!Array.isArray(dbState.categories) || dbState.categories.length === 0) {
    ensureCategoriesSetup();
  }
  return dbState.categories || DEFAULT_CATEGORIES;
}

function getCategoryMeta(catName) {
  const clean = (catName || '').trim();
  const cats = getAllCategories();
  const found = cats.find((c) => c.name.trim().toLowerCase() === clean.toLowerCase());
  if (found) return found;
  // Fallback determinístico por hash do nome
  let hash = 0;
  for (let i = 0; i < clean.length; i++) {
    hash = ((hash << 5) - hash) + clean.charCodeAt(i);
    hash |= 0;
  }
  const color = CATEGORY_FALLBACK_COLORS[Math.abs(hash) % CATEGORY_FALLBACK_COLORS.length];
  return {
    id: null,
    name: clean || 'Sem Categoria',
    icon: '🏷️',
    color,
    role: null
  };
}

function getCategoryNameByRole(role, fallback) {
  const cats = getAllCategories();
  const found = cats.find((c) => c.role === role);
  return found ? found.name : fallback;
}

function getEmergencyCategoryName() {
  return getCategoryNameByRole('emergency', EMERGENCY_CATEGORY);
}

function categoryHasRole(catName, role) {
  if (!catName) return false;
  const meta = getCategoryMeta(catName);
  return meta && meta.role === role;
}

function getCategoryUsageCounts() {
  const counts = {};
  (dbState?.transactions || []).forEach((tx) => {
    const k = (tx.categoria || '').trim().toLowerCase();
    if (k) counts[k] = (counts[k] || 0) + 1;
  });
  (dbState?.recurringBills || []).forEach((bill) => {
    const k = (bill.categoria || '').trim().toLowerCase();
    if (k) counts[k] = (counts[k] || 0) + 1;
  });
  return counts;
}

/**
 * Atualiza todos os <select> de categorias espalhados pelo aplicativo
 */
function updateCategoryDropdowns() {
  const cats = getAllCategories();
  const optionsHtml = cats
    .map((c) => `<option value="${escapeHTML(c.name)}">${escapeHTML(c.icon || '🏷️')} ${escapeHTML(c.name)}</option>`)
    .join('');

  const selectConfigs = [
    { id: 'filter-category', includeAll: true, allLabel: 'Todas as Categorias' },
    { id: 'tx-categoria', includeAll: false },
    { id: 'card-installments-cat', includeAll: false },
    { id: 'card-purchase-cat', includeAll: false },
    { id: 'rec-bill-cat', includeAll: false }
  ];

  selectConfigs.forEach(({ id, includeAll, allLabel }) => {
    const el = document.getElementById(id);
    if (!el) return;
    const prevVal = el.value;
    el.innerHTML = (includeAll ? `<option value="all">${allLabel}</option>` : '') + optionsHtml;
    if (prevVal && Array.from(el.options).some((opt) => opt.value === prevVal)) {
      el.value = prevVal;
    } else if (includeAll) {
      el.value = 'all';
    }
  });

  renderSettingsCategoriesPreview();
}

// ============================================================
// 3.66 GESTÃO DINÂMICA DE MESES (ADICIONAR MAIS MESES EM AJUSTES)
// ============================================================

function computeOffsetMonthId(baseMonthId, offset = 0) {
  if (!baseMonthId || !baseMonthId.includes('-')) return currentMonth;
  const parts = baseMonthId.split('-');
  let year = parseInt(parts[0], 10);
  let month = parseInt(parts[1], 10) + offset;
  while (month > 12) {
    month -= 12;
    year += 1;
  }
  while (month < 1) {
    month += 12;
    year -= 1;
  }
  return `${year}-${month < 10 ? '0' + month : month}`;
}

function buildMonthObject(monthId) {
  if (!monthId || !/^\d{4}-\d{2}$/.test(monthId)) return null;
  const [yearStr, monthStr] = monthId.split('-');
  const year = parseInt(yearStr, 10);
  const monthNum = parseInt(monthStr, 10);
  if (isNaN(year) || isNaN(monthNum) || monthNum < 1 || monthNum > 12) return null;

  const monthNames = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];
  const monthShorts = [
    'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun',
    'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'
  ];
  return {
    id: monthId,
    label: `${monthNames[monthNum - 1]} / ${year}`,
    short: `${monthShorts[monthNum - 1]}/${String(year).slice(2)}`
  };
}

/**
 * Reconstrói MONTHS_LIST em ordem cronológica combinando meses padrão,
 * meses personalizados (dbState.customMonths) e quaisquer meses com lançamentos.
 */
function ensureMonthsSetup() {
  if (!dbState) return false;
  let changed = false;

  if (!Array.isArray(dbState.customMonths)) {
    dbState.customMonths = [];
    changed = true;
  }
  if (!Array.isArray(dbState.archivedMonths)) {
    dbState.archivedMonths = [];
    changed = true;
  }
  if (!dbState.exportedYears || typeof dbState.exportedYears !== 'object') {
    dbState.exportedYears = {};
    changed = true;
  }
  if (!dbState.yearEndReminderDismissed || typeof dbState.yearEndReminderDismissed !== 'object') {
    dbState.yearEndReminderDismissed = {};
    changed = true;
  }

  const archivedSet = new Set(dbState.archivedMonths);
  const allIds = new Set();

  BASE_MONTH_IDS.forEach((id) => {
    if (!archivedSet.has(id)) allIds.add(id);
  });

  dbState.customMonths.forEach((id) => {
    if (!archivedSet.has(id) && buildMonthObject(id)) allIds.add(id);
  });

  (dbState.transactions || []).forEach((tx) => {
    if (tx.mes && !archivedSet.has(tx.mes) && buildMonthObject(tx.mes)) {
      allIds.add(tx.mes);
    }
  });

  // Garante pelo menos 1 mês disponível
  if (allIds.size === 0) {
    allIds.add(getOperationalMonth());
  }

  const sortedObjs = Array.from(allIds)
    .sort((a, b) => a.localeCompare(b))
    .map((id) => buildMonthObject(id))
    .filter(Boolean);

  MONTHS_LIST.length = 0;
  sortedObjs.forEach((m) => MONTHS_LIST.push(m));

  if (!MONTHS_LIST.some((m) => m.id === currentMonth) && MONTHS_LIST.length > 0) {
    currentMonth = MONTHS_LIST[0].id;
  }

  return changed;
}

/**
 * Copia receitas fixas (salários) e contas fixas ativas para um mês recém-criado
 */
function seedFixedEntriesForNewMonth(targetMonthId) {
  if (!dbState || !Array.isArray(dbState.transactions)) return 0;
  let createdCount = 0;

  // 1. Copia receitas recorrentes (ex: salários) do último mês preenchido que possua receitas fixas
  const monthsWithSalary = Array.from(new Set(
    dbState.transactions
      .filter((tx) => tx.tipo === 'receita' && (!tx.parcelasTotal || tx.parcelasTotal <= 1) && !isEmergencyCategory(tx.categoria))
      .map((tx) => tx.mes)
      .filter(Boolean)
  )).sort();

  const sourceMonth = monthsWithSalary[monthsWithSalary.length - 1];
  if (sourceMonth && sourceMonth !== targetMonthId) {
    const sourceIncomes = dbState.transactions.filter(
      (tx) => tx.mes === sourceMonth && tx.tipo === 'receita' && (!tx.parcelasTotal || tx.parcelasTotal <= 1) && !isEmergencyCategory(tx.categoria)
    );

    sourceIncomes.forEach((inc) => {
      // Se a receita recorrente tinha prazo final definido e o novo mês já passou desse prazo, não recria
      if (inc.recorrenciaAte && targetMonthId > inc.recorrenciaAte) return;
      const normDesc = normalizeTextSimple(inc.descricao);
      const exists = dbState.transactions.some(
        (t) => t.mes === targetMonthId && t.tipo === 'receita' && normalizeTextSimple(t.descricao) === normDesc
      );
      if (!exists) {
        const srcDay = parseInt((getTransactionDueDate(inc) || '').split('-')[2], 10) || 5;
        const dueDate = buildDateForMonth(targetMonthId, srcDay);
        dbState.transactions.push({
          id: `tx_seed_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          tipo: 'receita',
          status: 'pendente',
          valor: parseFloat(inc.valor) || 0,
          mes: targetMonthId,
          data: dueDate,
          dataVencimento: dueDate,
          descricao: inc.descricao,
          categoria: inc.categoria,
          formaPagamento: inc.formaPagamento || 'pix',
          responsavel: inc.responsavel || 'Casa',
          lancadoPor: currentUser,
          parcelasTotal: 1,
          parcelaAtual: 1
        });
        createdCount++;
      }
    });
  }

  // 2. Copia contas fixas ativas (exceto cartões pausados e faturas dinâmicas de cartão)
  const pausedCardIds = getPausedCardIds();
  const activeBills = (dbState.recurringBills || []).filter((b) => b.ativo !== false);

  activeBills.forEach((bill) => {
    const linkedCardId = getRecurringBillCardId(bill);
    if (linkedCardId && pausedCardIds.has(linkedCardId)) return;
    // Evita criar fatura de cartão duplicada se for conta de fatura automática (elas já aparecem pelas compras)
    if (linkedCardId) return;

    const alreadyExists = dbState.transactions.some(
      (tx) => tx.mes === targetMonthId && txMatchesRecurringBill(tx, bill)
    );
    if (alreadyExists) return;

    const eff = getEffectiveRecurringBill(bill, targetMonthId);
    const dueDate = buildDateForMonth(targetMonthId, eff.diaVencimento || 10);
    dbState.transactions.push({
      id: `tx_rec_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      tipo: 'despesa',
      status: 'pendente',
      valor: parseFloat(eff.valor) || 0,
      mes: targetMonthId,
      data: dueDate,
      dataVencimento: dueDate,
      descricao: eff.descricao,
      categoria: eff.categoria || 'Contas de Consumo',
      formaPagamento: eff.formaPagamento || 'pix',
      responsavel: eff.responsavel || 'Casa',
      lancadoPor: currentUser,
      parcelasTotal: 1,
      parcelaAtual: 1,
      recurringBillId: bill.id
    });
    createdCount++;
  });

  return createdCount;
}

window.addNextMonths = function(count = 1) {
  if (!dbState) return;
  ensureMonthsSetup();

  const remainingSlots = Math.max(0, MAX_CALENDAR_MONTHS - MONTHS_LIST.length);
  if (remainingSlots <= 0) {
    showToast(`Limite máximo de ${MAX_CALENDAR_MONTHS} meses atingido! Exporte e arquive um ano antigo abaixo para liberar espaço.`, 'warning');
    return;
  }

  const requestedQty = Math.max(1, parseInt(count, 10) || 1);
  if (requestedQty > remainingSlots) {
    showToast(`Restam apenas ${remainingSlots} vaga(s) no limite de ${MAX_CALENDAR_MONTHS} meses. Adicione menos meses ou arquive um ano antigo.`, 'warning');
    return;
  }

  const lastMonthId = MONTHS_LIST.length > 0 ? MONTHS_LIST[MONTHS_LIST.length - 1].id : currentMonth;
  const copyFixed = !!document.getElementById('settings-months-copy-fixed')?.checked;

  const addedIds = [];
  let totalSeeded = 0;

  for (let i = 1; i <= requestedQty; i++) {
    const nextId = computeOffsetMonthId(lastMonthId, i);
    // Se estava arquivado antes, reativa
    dbState.archivedMonths = (dbState.archivedMonths || []).filter((id) => id !== nextId);
    if (!dbState.customMonths.includes(nextId) && !BASE_MONTH_IDS.has(nextId)) {
      dbState.customMonths.push(nextId);
    }
    addedIds.push(nextId);
    if (copyFixed) {
      totalSeeded += seedFixedEntriesForNewMonth(nextId);
    }
  }

  ensureMonthsSetup();
  saveDatabase(currentUser);

  const firstAdded = buildMonthObject(addedIds[0]);
  const lastAdded = buildMonthObject(addedIds[addedIds.length - 1]);
  const rangeText = addedIds.length === 1
    ? (firstAdded ? firstAdded.label : addedIds[0])
    : `${firstAdded ? firstAdded.short : addedIds[0]} até ${lastAdded ? lastAdded.short : addedIds[addedIds.length - 1]}`;
  const seededNote = copyFixed && totalSeeded > 0 ? ` (${totalSeeded} lançamento(s) fixo(s) copiado(s))` : '';
  showToast(`+${addedIds.length} mês(es) adicionado(s): ${rangeText}${seededNote}! 📅`, 'success');
};

window.handleAddSpecificMonth = function(e) {
  if (e && e.preventDefault) e.preventDefault();
  if (!dbState) return;
  ensureMonthsSetup();

  const monthNum = document.getElementById('settings-add-month-num')?.value;
  const yearVal = parseInt(document.getElementById('settings-add-month-year')?.value, 10);

  if (!monthNum || isNaN(yearVal)) {
    showToast('Selecione um mês e ano válidos.', 'warning');
    return;
  }

  const targetId = `${yearVal}-${monthNum}`;
  const mObj = buildMonthObject(targetId);
  if (!mObj) {
    showToast('Data inválida.', 'error');
    return;
  }

  if (MONTHS_LIST.some((m) => m.id === targetId)) {
    currentMonth = targetId;
    const selector = document.getElementById('month-selector');
    if (selector) selector.value = currentMonth;
    refreshAllUI();
    showToast(`${mObj.label} já está disponível! Navegamos para ele.`, 'info');
    return;
  }

  if (MONTHS_LIST.length >= MAX_CALENDAR_MONTHS) {
    showToast(`Limite máximo de ${MAX_CALENDAR_MONTHS} meses atingido! Exporte e arquive um ano antigo para liberar espaço.`, 'warning');
    return;
  }

  // Impede pular anos muito distantes do calendário atual
  const lastYear = MONTHS_LIST.length > 0 ? parseInt(MONTHS_LIST[MONTHS_LIST.length - 1].id.split('-')[0], 10) : new Date().getFullYear();
  const firstYear = MONTHS_LIST.length > 0 ? parseInt(MONTHS_LIST[0].id.split('-')[0], 10) : new Date().getFullYear();
  if (yearVal > lastYear + 1 || yearVal < firstYear - 1) {
    showToast(`Escolha um ano dentro do intervalo permitido (${firstYear - 1} a ${lastYear + 1}).`, 'warning');
    return;
  }

  dbState.archivedMonths = (dbState.archivedMonths || []).filter((id) => id !== targetId);
  if (!dbState.customMonths.includes(targetId) && !BASE_MONTH_IDS.has(targetId)) {
    dbState.customMonths.push(targetId);
  }

  const copyFixed = !!document.getElementById('settings-months-copy-fixed')?.checked;
  const seeded = copyFixed ? seedFixedEntriesForNewMonth(targetId) : 0;

  ensureMonthsSetup();
  saveDatabase(currentUser);

  const seededNote = seeded > 0 ? ` com ${seeded} lançamento(s) fixo(s)` : '';
  showToast(`Mês ${mObj.label} adicionado${seededNote}! 📅`, 'success');
};

window.removeCustomMonth = function(monthId) {
  if (!dbState || !monthId || BASE_MONTH_IDS.has(monthId)) return;

  const mObj = buildMonthObject(monthId);
  const label = mObj ? mObj.label : monthId;
  const monthTxs = (dbState.transactions || []).filter((tx) => tx.mes === monthId);

  if (monthTxs.length > 0) {
    const ok = confirm(`O mês ${label} possui ${monthTxs.length} lançamento(s). Deseja remover o mês e excluir esses lançamentos?`);
    if (!ok) return;
    dbState.transactions = dbState.transactions.filter((tx) => tx.mes !== monthId);
  }

  dbState.customMonths = (dbState.customMonths || []).filter((id) => id !== monthId);
  ensureMonthsSetup();

  if (currentMonth === monthId && MONTHS_LIST.length > 0) {
    currentMonth = MONTHS_LIST[MONTHS_LIST.length - 1].id;
  }

  saveDatabase(currentUser);
  showToast(`Mês ${label} removido do calendário.`, 'info');
};

function renderSettingsMonthsManager() {
  const badge = document.getElementById('settings-months-range-badge');
  const limitLabel = document.getElementById('settings-months-limit-label');
  const limitBar = document.getElementById('settings-months-limit-bar');
  const limitHint = document.getElementById('settings-months-limit-hint');
  const wrapper = document.getElementById('settings-custom-months-wrapper');
  const countEl = document.getElementById('settings-custom-months-count');
  const listEl = document.getElementById('settings-custom-months-list');
  const yearSelect = document.getElementById('settings-add-month-year');
  const monthSelect = document.getElementById('settings-add-month-num');

  const totalMonths = MONTHS_LIST.length;
  const remaining = Math.max(0, MAX_CALENDAR_MONTHS - totalMonths);
  const pct = Math.min(100, Math.round((totalMonths / MAX_CALENDAR_MONTHS) * 100));

  if (MONTHS_LIST.length > 0) {
    const first = MONTHS_LIST[0];
    const last = MONTHS_LIST[MONTHS_LIST.length - 1];
    if (badge) {
      badge.textContent = `${first.short} até ${last.short} (${totalMonths} / ${MAX_CALENDAR_MONTHS} meses)`;
    }

    // Popula anos permitidos no seletor específico (no máximo 1 ano antes e 1 ano depois do intervalo atual)
    const firstYear = parseInt(first.id.split('-')[0], 10);
    const lastYear = parseInt(last.id.split('-')[0], 10);
    const nextSuggested = computeOffsetMonthId(last.id, 1);
    const [sugYear, sugMonth] = nextSuggested.split('-');

    if (yearSelect) {
      const prevY = yearSelect.value;
      const allowedYears = [];
      for (let y = Math.max(2024, firstYear - 1); y <= lastYear + 1; y++) {
        allowedYears.push(String(y));
      }
      yearSelect.innerHTML = allowedYears.map((y) => `<option value="${y}">${y}</option>`).join('');
      if (prevY && allowedYears.includes(prevY)) {
        yearSelect.value = prevY;
      } else if (allowedYears.includes(sugYear)) {
        yearSelect.value = sugYear;
      }
    }
    if (monthSelect && document.activeElement !== monthSelect && !monthSelect.dataset.userTouched) {
      monthSelect.value = sugMonth;
    }
  }

  // Barra de capacidade de 36 meses
  if (limitLabel) {
    limitLabel.textContent = remaining > 0
      ? `${totalMonths} / ${MAX_CALENDAR_MONTHS} meses (${remaining} disponíveis)`
      : `${totalMonths} / ${MAX_CALENDAR_MONTHS} meses (Limite atingido)`;
    limitLabel.className = remaining === 0
      ? 'font-extrabold text-rose-600'
      : (pct >= 80 ? 'font-extrabold text-amber-700' : 'font-extrabold text-teal-700');
  }
  if (limitBar) {
    limitBar.style.width = `${pct}%`;
    limitBar.className = remaining === 0
      ? 'h-full bg-rose-500 rounded-full transition-all duration-500'
      : (pct >= 80 ? 'h-full bg-amber-500 rounded-full transition-all duration-500' : 'h-full bg-teal-500 rounded-full transition-all duration-500');
  }
  if (limitHint) {
    if (remaining === 0) {
      limitHint.textContent = 'Limite de 36 meses atingido! Extraia e arquive um ano antigo abaixo para liberar novas vagas.';
      limitHint.className = 'text-[11px] font-semibold text-rose-600';
    } else if (pct >= 80) {
      limitHint.textContent = `Atenção: restam apenas ${remaining} vaga(s). Recomendamos extrair e arquivar o ano mais antigo quando virar o ano.`;
      limitHint.className = 'text-[11px] font-medium text-amber-700';
    } else {
      limitHint.textContent = `Você ainda pode adicionar até ${remaining} mês(es) no calendário (limite ideal de ${MAX_CALENDAR_MONTHS} meses).`;
      limitHint.className = 'text-[11px] text-slate-500';
    }
  }

  // Habilita/desabilita botões conforme vagas restantes
  [1, 3, 6, 12].forEach((n) => {
    const btn = document.getElementById(`btn-add-months-${n}`);
    if (btn) btn.disabled = n > remaining;
  });
  const btnSpec = document.getElementById('btn-add-specific-month');
  if (btnSpec) btnSpec.disabled = remaining <= 0;

  const customIds = Array.from(new Set((dbState?.customMonths || []).filter((id) => !BASE_MONTH_IDS.has(id) && buildMonthObject(id)))).sort();

  if (wrapper) {
    if (customIds.length > 0) wrapper.classList.remove('hidden');
    else wrapper.classList.add('hidden');
  }
  if (countEl) {
    countEl.textContent = `${customIds.length} ${customIds.length === 1 ? 'mês' : 'meses'}`;
  }
  if (listEl) {
    listEl.innerHTML = customIds.map((id) => {
      const m = buildMonthObject(id);
      return `
        <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-semibold bg-teal-50 border border-teal-200 text-teal-800">
          <button type="button" onclick="onMonthChange('${id}'); switchTab('dashboard');" class="hover:underline cursor-pointer" title="Ir para ${escapeHTML(m.label)}">
            📅 ${escapeHTML(m.short)}
          </button>
          <button type="button" onclick="removeCustomMonth('${id}')" class="w-4 h-4 rounded-full hover:bg-rose-100 text-teal-600 hover:text-rose-600 flex items-center justify-center transition" title="Remover ${escapeHTML(m.label)}">
            <i class="fa-solid fa-xmark text-[9px]"></i>
          </button>
        </span>
      `;
    }).join('');
  }

  renderSettingsAnnualExport();
}

// ============================================================
// 3.67 EXTRAÇÃO ANUAL, ARQUIVAMENTO & LEMBRETE DE FIM DE ANO
// ============================================================

function getAvailableYearsList() {
  const yearsSet = new Set();
  MONTHS_LIST.forEach((m) => {
    if (m.id && m.id.includes('-')) yearsSet.add(m.id.split('-')[0]);
  });
  (dbState?.transactions || []).forEach((tx) => {
    if (tx.mes && tx.mes.includes('-')) yearsSet.add(tx.mes.split('-')[0]);
  });
  return Array.from(yearsSet).sort();
}

function renderSettingsAnnualExport() {
  const selectEl = document.getElementById('export-year-selector');
  if (!selectEl) return;

  const years = getAvailableYearsList();
  const prevVal = selectEl.value;

  selectEl.innerHTML = years.map((y) => {
    const mCount = MONTHS_LIST.filter((m) => m.id.startsWith(`${y}-`)).length;
    const txCount = (dbState?.transactions || []).filter((tx) => (tx.mes || '').startsWith(`${y}-`)).length;
    return `<option value="${y}">${y} (${mCount} meses • ${txCount} lanç.)</option>`;
  }).join('');

  if (prevVal && years.includes(prevVal)) {
    selectEl.value = prevVal;
  } else if (years.length > 0) {
    // Seleciona por padrão o ano mais antigo (mais comum para extração/arquivamento)
    selectEl.value = years[0];
  }

  onExportYearSelectionChange();
}

window.onExportYearSelectionChange = function() {
  const year = document.getElementById('export-year-selector')?.value;
  const badgeEl = document.getElementById('export-year-status-badge');
  const noteEl = document.getElementById('export-year-summary-note');
  const archiveBtn = document.getElementById('btn-archive-selected-year');

  if (!year) return;

  const exportedAt = dbState?.exportedYears?.[year];
  const yearMonths = MONTHS_LIST.filter((m) => m.id.startsWith(`${year}-`));
  const yearTxs = (dbState?.transactions || []).filter((tx) => (tx.mes || '').startsWith(`${year}-`));
  const totalYears = getAvailableYearsList().length;

  if (badgeEl) {
    if (exportedAt) {
      const brDate = formatDateBr(exportedAt.split('T')[0]) + '/' + exportedAt.slice(0, 4);
      badgeEl.textContent = `✅ Extraído em ${brDate}`;
      badgeEl.className = 'text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200';
    } else {
      badgeEl.textContent = `⏳ ${year} ainda não extraído`;
      badgeEl.className = 'text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200';
    }
  }

  if (noteEl) {
    if (exportedAt) {
      noteEl.textContent = `Ano ${year}: ${yearMonths.length} mês(es) e ${yearTxs.length} lançamento(s). Já possui backup extraído — se desejar, você pode arquivar e liberar ${yearMonths.length} vaga(s) no calendário.`;
    } else {
      noteEl.textContent = `Ano ${year}: ${yearMonths.length} mês(es) e ${yearTxs.length} lançamento(s). Baixe primeiro o Excel ou Backup JSON de ${year} para proteger seu histórico antes de arquivar.`;
    }
  }

  if (archiveBtn) {
    archiveBtn.disabled = totalYears <= 1;
    archiveBtn.className = exportedAt && totalYears > 1
      ? 'px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-sm active:scale-95 transition flex items-center justify-center gap-1.5 whitespace-nowrap sm:ml-auto'
      : 'px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold text-xs active:scale-95 transition flex items-center justify-center gap-1.5 whitespace-nowrap sm:ml-auto disabled:opacity-40 disabled:cursor-not-allowed';
  }
};

window.exportSelectedYearToExcel = function() {
  const year = document.getElementById('export-year-selector')?.value;
  if (year) exportYearToExcel(year);
};

window.exportYearToExcel = function(year) {
  if (!year) return;
  if (typeof XLSX === 'undefined') {
    showToast('Biblioteca Excel ainda carregando...', 'warning');
    return;
  }

  try {
    const yearStr = String(year);
    const yearMonths = MONTHS_LIST.filter((m) => m.id.startsWith(`${yearStr}-`));
    const yearTxs = (dbState?.transactions || []).filter((tx) => (tx.mes || '').startsWith(`${yearStr}-`));

    if (yearTxs.length === 0 && yearMonths.length === 0) {
      showToast(`Nenhum dado encontrado para o ano de ${yearStr}.`, 'info');
      return;
    }

    const wb = XLSX.utils.book_new();
    const cardMap = {};
    (dbState.cards || []).forEach((c) => { cardMap[c.id] = c.nome; });

    // Aba 1: Lançamentos do Ano
    const rawLancamentos = yearTxs.map((tx) => ({
      'ID': tx.id,
      'Data Vencimento': getTransactionDueDate(tx),
      'Mês Referência': tx.mes,
      'Status': (tx.status === 'pago' || tx.status === 'recebido') ? 'PAGO/RECEBIDO' : 'PENDENTE',
      'Descrição': tx.descricao,
      'Tipo': (tx.tipo || '').toUpperCase(),
      'Categoria': tx.categoria,
      'Forma de Pagamento': formatPaymentMethodName(tx.formaPagamento, cardMap),
      'Responsável': tx.responsavel || 'Casa',
      'Lançado Por': tx.lancadoPor || 'Casal',
      'Valor (R$)': parseFloat(tx.valor) || 0,
      'Parcela / Recorrência': tx.recorrente
        ? `Recorrente${tx.recorrenciaAte ? ` (até ${tx.recorrenciaAte})` : ''}`
        : (tx.parcelasTotal > 1 ? `${tx.parcelaAtual}/${tx.parcelasTotal}` : 'À vista')
    }));
    const wsLanc = XLSX.utils.json_to_sheet(rawLancamentos.length ? rawLancamentos : [{ 'Aviso': `Sem lançamentos em ${yearStr}` }]);
    XLSX.utils.book_append_sheet(wb, wsLanc, `Lancamentos_${yearStr}`);

    // Aba 2: Resumo Mensal do Ano
    const rawResumo = yearMonths.map((m) => {
      const cum = getCumulativeFinancialState(m.id);
      const txs = cum.monthTxs;
      const reservaEmergencia = txs
        .filter((t) => t.tipo === 'despesa' && isEmergencyCategory(t.categoria))
        .reduce((acc, t) => acc + (parseFloat(t.valor) || 0), 0);
      const gastosPorCategoria = {};
      txs.filter((t) => t.tipo === 'despesa').forEach((t) => {
        const c = t.categoria || 'Outros';
        gastosPorCategoria[c] = (gastosPorCategoria[c] || 0) + (parseFloat(t.valor) || 0);
      });
      const maiorCat = Object.entries(gastosPorCategoria).sort((a, b) => b[1] - a[1])[0];

      return {
        'Mês': m.label,
        'Receita Líquida (R$)': cum.receitaPropria,
        'Contas Fixas & Var. (R$)': cum.contasFixasVariaveis,
        'Cartões Ativos (R$)': cum.cartoesAtivosMes,
        'Total Despesas (R$)': cum.despesasTotal,
        'Saldo do Mês (R$)': cum.saldoProprio,
        'Reserva Emergência (R$)': reservaEmergencia,
        'Maior Categoria': maiorCat ? `${maiorCat[0]} (${formatBRL(maiorCat[1])})` : '-'
      };
    });
    const wsResumo = XLSX.utils.json_to_sheet(rawResumo.length ? rawResumo : [{ 'Aviso': `Sem meses em ${yearStr}` }]);
    XLSX.utils.book_append_sheet(wb, wsResumo, `Resumo_${yearStr}`);

    // Aba 3: Totais por Categoria no Ano
    const annualCatTotals = {};
    yearTxs.filter((tx) => tx.tipo === 'despesa').forEach((tx) => {
      const c = tx.categoria || 'Outros';
      if (!annualCatTotals[c]) annualCatTotals[c] = { qtd: 0, total: 0 };
      annualCatTotals[c].qtd += 1;
      annualCatTotals[c].total += (parseFloat(tx.valor) || 0);
    });
    const rawCats = Object.entries(annualCatTotals)
      .sort((a, b) => b[1].total - a[1].total)
      .map(([cat, info]) => ({
        'Categoria': cat,
        'Qtd Lançamentos': info.qtd,
        'Total no Ano (R$)': Math.round(info.total * 100) / 100
      }));
    const wsCats = XLSX.utils.json_to_sheet(rawCats.length ? rawCats : [{ 'Aviso': 'Sem despesas no ano' }]);
    XLSX.utils.book_append_sheet(wb, wsCats, `Categorias_${yearStr}`);

    XLSX.writeFile(wb, `Fechamento_Anual_${yearStr}_Casal_Gatos.xlsx`);

    if (!dbState.exportedYears) dbState.exportedYears = {};
    dbState.exportedYears[yearStr] = new Date().toISOString();
    saveDatabase(currentUser);
    showToast(`Fechamento Excel de ${yearStr} baixado e registrado com sucesso! 📊`, 'success');
  } catch (err) {
    console.error('Erro ao exportar Excel do ano:', err);
    showToast('Erro ao gerar a planilha anual.', 'error');
  }
};

window.exportSelectedYearBackupJSON = function() {
  const year = document.getElementById('export-year-selector')?.value;
  if (year) exportYearBackupJSON(year);
};

window.exportYearBackupJSON = function(year) {
  if (!year || !dbState) return;
  const yearStr = String(year);
  const yearMonths = MONTHS_LIST.filter((m) => m.id.startsWith(`${yearStr}-`)).map((m) => m.id);
  const yearTxs = (dbState.transactions || []).filter((tx) => (tx.mes || '').startsWith(`${yearStr}-`));

  const payload = {
    type: 'annual_archive',
    year: yearStr,
    exportedAt: new Date().toISOString(),
    exportedBy: currentUser,
    months: yearMonths,
    categories: dbState.categories || DEFAULT_CATEGORIES,
    cards: dbState.cards || [],
    budgets: dbState.budgets || {},
    transactions: yearTxs
  };

  const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(payload, null, 2));
  const dlAnchor = document.createElement('a');
  dlAnchor.setAttribute('href', dataStr);
  dlAnchor.setAttribute('download', `backup_anual_${yearStr}_financas_casal.json`);
  dlAnchor.click();

  if (!dbState.exportedYears) dbState.exportedYears = {};
  dbState.exportedYears[yearStr] = new Date().toISOString();
  saveDatabase(currentUser);
  showToast(`Backup JSON de ${yearStr} salvo com sucesso! 💾`, 'success');
};

window.archiveSelectedYearData = function() {
  const year = document.getElementById('export-year-selector')?.value;
  if (year) archiveYearData(year);
};

window.archiveYearData = function(year) {
  if (!year || !dbState) return;
  const yearStr = String(year);
  const availableYears = getAvailableYearsList();

  if (availableYears.length <= 1) {
    showToast('Você precisa manter pelo menos 1 ano ativo no aplicativo.', 'warning');
    return;
  }

  // Trava de segurança: exige exportação prévia antes de permitir limpar o ano
  if (!dbState.exportedYears || !dbState.exportedYears[yearStr]) {
    showToast(`Antes de arquivar ${yearStr}, clique primeiro em "Baixar Excel do Ano" ou "Backup JSON do Ano" para não perder seus dados!`, 'warning');
    return;
  }

  const yearMonthIds = MONTHS_LIST.filter((m) => m.id.startsWith(`${yearStr}-`)).map((m) => m.id);
  const yearTxCount = (dbState.transactions || []).filter((tx) => (tx.mes || '').startsWith(`${yearStr}-`)).length;

  const ok = confirm(
    `Arquivar o ano ${yearStr}?\n\n` +
    `• ${yearMonthIds.length} mês(es) serão removidos do calendário (liberando vagas no limite de ${MAX_CALENDAR_MONTHS} meses).\n` +
    `• ${yearTxCount} lançamento(s) de ${yearStr} serão limpos do app (você já extraiu o arquivo de ${yearStr}).\n\n` +
    `Deseja confirmar o arquivamento?`
  );
  if (!ok) return;

  dbState.transactions = (dbState.transactions || []).filter((tx) => !(tx.mes || '').startsWith(`${yearStr}-`));
  dbState.customMonths = (dbState.customMonths || []).filter((id) => !id.startsWith(`${yearStr}-`));
  if (!Array.isArray(dbState.archivedMonths)) dbState.archivedMonths = [];
  yearMonthIds.forEach((id) => {
    if (!dbState.archivedMonths.includes(id)) dbState.archivedMonths.push(id);
  });

  ensureMonthsSetup();
  if ((currentMonth || '').startsWith(`${yearStr}-`) && MONTHS_LIST.length > 0) {
    currentMonth = MONTHS_LIST[0].id;
  }

  saveDatabase(currentUser);
  showToast(`Ano ${yearStr} arquivado! ${yearMonthIds.length} vaga(s) liberada(s) no calendário. 📦`, 'success');
};

/**
 * Avalia se deve exibir o lembrete automático de fim de ano na Visão Geral:
 * - Em Dezembro: lembra de extrair o ano atual.
 * - Em Janeiro: lembra de extrair o ano anterior que acabou de fechar.
 * - Ou se o usuário estiver visualizando Dezembro de algum ano não exportado.
 * - Ou se o calendário estiver quase cheio (>= 30 de 36 meses), lembra de extrair o ano mais antigo.
 */
function getYearEndReminderTarget() {
  if (!dbState) return null;
  const availableYears = getAvailableYearsList();
  if (availableYears.length === 0) return null;

  const exportedYears = dbState.exportedYears || {};
  const dismissedMap = dbState.yearEndReminderDismissed || {};
  const now = new Date();
  const realYear = now.getFullYear();
  const realMonth = now.getMonth(); // 0 = Jan, 11 = Dez

  const isSnoozed = (yr) => {
    const ts = dismissedMap[yr];
    if (!ts) return false;
    const diffDays = (Date.now() - new Date(ts).getTime()) / (1000 * 60 * 60 * 24);
    return diffDays < 7;
  };

  let targetYear = null;
  let reason = 'year_end';

  if (realMonth === 11 && availableYears.includes(String(realYear)) && !exportedYears[String(realYear)]) {
    targetYear = String(realYear);
    reason = 'december';
  } else if (realMonth === 0 && availableYears.includes(String(realYear - 1)) && !exportedYears[String(realYear - 1)]) {
    targetYear = String(realYear - 1);
    reason = 'january';
  } else if (currentMonth && currentMonth.endsWith('-12')) {
    const viewingYear = currentMonth.split('-')[0];
    if (availableYears.includes(viewingYear) && !exportedYears[viewingYear]) {
      targetYear = viewingYear;
      reason = 'viewing_december';
    }
  } else if (MONTHS_LIST.length >= 30) {
    const oldestYear = availableYears[0];
    if (oldestYear && !exportedYears[oldestYear]) {
      targetYear = oldestYear;
      reason = 'near_limit';
    }
  }

  if (!targetYear || isSnoozed(targetYear)) return null;

  const txCount = (dbState.transactions || []).filter((tx) => (tx.mes || '').startsWith(`${targetYear}-`)).length;
  if (txCount === 0) return null;

  return { year: targetYear, reason, txCount };
}

window.dismissYearEndReminder = function(year) {
  if (!dbState || !year) return;
  if (!dbState.yearEndReminderDismissed) dbState.yearEndReminderDismissed = {};
  dbState.yearEndReminderDismissed[String(year)] = new Date().toISOString();
  saveDatabase(currentUser);
  showToast(`Lembrete de ${year} adiado por 7 dias. Você pode exportar a qualquer momento em Ajustes.`, 'info');
};

function renderYearEndReminderBanner() {
  const container = document.getElementById('dashboard-yearend-reminder-banner');
  if (!container) return;

  const target = getYearEndReminderTarget();
  if (!target) {
    container.classList.add('hidden');
    container.innerHTML = '';
    return;
  }

  const { year, reason, txCount } = target;
  let headline = `Fechamento de ${year}: extraia seus dados para não perder o histórico!`;
  let subtext = `Você tem ${txCount} lançamento(s) em ${year}. Baixe agora a planilha Excel (.xlsx) ou o Backup (.json) de ${year} para guardar com segurança.`;

  if (reason === 'december') {
    headline = `Fim de ano chegando! Extraia os dados de ${year}`;
  } else if (reason === 'january') {
    headline = `Novo ano começou! Salve o fechamento completo de ${year}`;
  } else if (reason === 'near_limit') {
    headline = `Calendário quase no limite (${MONTHS_LIST.length}/${MAX_CALENDAR_MONTHS} meses): extraia ${year}`;
    subtext = `Baixe os dados de ${year} (${txCount} lançamentos) para poder arquivar o ano antigo e liberar novas vagas em Ajustes.`;
  }

  container.classList.remove('hidden');
  container.innerHTML = `
    <div class="relative bg-gradient-to-r from-amber-50 via-orange-50/70 to-white border border-amber-300/90 rounded-2xl p-4 sm:p-5 shadow-sm">
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
        <div class="flex items-start gap-3">
          <div class="w-11 h-11 rounded-xl bg-amber-500 text-white flex items-center justify-center text-lg flex-shrink-0 mt-0.5 shadow-sm shadow-amber-500/20">
            <i class="fa-solid fa-bell"></i>
          </div>
          <div>
            <div class="flex items-center gap-2 flex-wrap">
              <h3 class="text-sm sm:text-base font-bold text-amber-950 font-display">${escapeHTML(headline)}</h3>
              <span class="bg-amber-100 text-amber-800 text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full border border-amber-300">
                Lembrete Anual
              </span>
            </div>
            <p class="text-xs sm:text-sm text-amber-900/85 mt-1">${escapeHTML(subtext)}</p>
          </div>
        </div>
        <div class="flex items-center gap-2 flex-wrap shrink-0">
          <button type="button" onclick="exportYearToExcel('${year}')" class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm active:scale-95 transition flex items-center gap-1.5 whitespace-nowrap">
            <i class="fa-solid fa-file-excel"></i>
            <span>Baixar Excel ${year}</span>
          </button>
          <button type="button" onclick="exportYearBackupJSON('${year}')" class="px-3 py-2 rounded-xl bg-white hover:bg-amber-50 text-amber-900 border border-amber-300 font-semibold text-xs active:scale-95 transition flex items-center gap-1.5 whitespace-nowrap">
            <i class="fa-solid fa-file-arrow-down"></i>
            <span>Backup JSON</span>
          </button>
          <button type="button" onclick="dismissYearEndReminder('${year}')" class="px-2.5 py-2 rounded-xl text-amber-700 hover:bg-amber-100/80 font-semibold text-xs transition whitespace-nowrap" title="Adiar lembrete por 7 dias">
            Lembrar depois
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderSettingsCategoriesPreview() {
  const preview = document.getElementById('settings-categories-preview');
  const countBadge = document.getElementById('settings-categories-count');
  const cats = getAllCategories();

  if (countBadge) {
    countBadge.textContent = `${cats.length} categorias`;
  }
  if (!preview) return;

  preview.innerHTML = cats
    .map((c) => `
      <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-semibold bg-slate-50 border border-slate-200 text-slate-700">
        <span class="w-2.5 h-2.5 rounded-full flex-shrink-0" style="background-color: ${escapeHTML(c.color || '#64748b')}"></span>
        <span>${escapeHTML(c.icon || '🏷️')}</span>
        <span>${escapeHTML(c.name)}</span>
      </span>
    `)
    .join('');
}

// ============================================================
// 3.68 GESTÃO CONFIGURÁVEL DE TETOS MENSAIS DE GASTOS
// ============================================================

const DEFAULT_BUDGET_SETTINGS = {
  alertThresholdPct: 80,   // % a partir do qual dispara alerta amarelo (50% a 95%)
  countMode: 'all',        // 'all' (Pagas + Pendentes) | 'paid' (Somente Já Pagas)
  showSummaryBar: true,    // Exibir barra de total combinado dos tetos
  includeActiveCards: true,  // true = inclui cartões ativos; false = apenas Pix, débito, boleto e dinheiro
  enableAlertsAndBell: true  // true = exibe aviso amarelo/vermelho e notificação no sino
};

const ESSENTIAL_CATEGORY_KEYWORDS = [
  'moradia', 'aluguel', 'condomínio', 'condominio',
  'mercado', 'supermercado', 'feira',
  'contas de consumo', 'contas da casa', 'energia', 'luz', 'água', 'agua', 'internet',
  'transporte', 'combustível', 'combustivel', 'uber',
  'saúde', 'saude', 'farmácia', 'farmacia', 'plano de saúde',
  'educação', 'educacao'
];

function isEssentialCategory(cat) {
  if (!cat) return false;
  const name = (typeof cat === 'string' ? cat : (cat.name || '')).toLowerCase();
  const role = typeof cat === 'object' ? (cat.role || '') : '';
  if (role === 'mercado') return true;
  return ESSENTIAL_CATEGORY_KEYWORDS.some((kw) => name.includes(kw));
}

function getBudgetConfigurableCategories() {
  const all = getAllCategories().filter((c) => {
    const role = (c.role || '').toLowerCase();
    return role !== 'receita' && role !== 'terceiros' && role !== 'emergency';
  });
  // Ordena colocando categorias essenciais primeiro na ordem natural, seguidas das demais
  const essentials = [];
  const others = [];
  all.forEach((c) => {
    if (isEssentialCategory(c)) essentials.push(c);
    else others.push(c);
  });
  return [...essentials, ...others];
}

function isTxEligibleForBudgets(tx, settings = null, cardIdsSet = null) {
  if (!tx || tx.tipo !== 'despesa') return false;
  const cfg = settings || getBudgetSettings();
  if (cfg.countMode === 'paid' && tx.status !== 'pago' && tx.status !== 'recebido') {
    return false;
  }
  if (cfg.includeActiveCards === false) {
    const linkedCard = getLinkedCardId(tx);
    if (linkedCard) return false;
    if (cardIdsSet && cardIdsSet.has(tx.formaPagamento)) return false;
  }
  return true;
}

function buildDefaultBudgetItems(legacyBudgets = null) {
  const b = legacyBudgets || DEFAULT_DATABASE.budgets || { pets: 280, mercado: 1200, delivery: 350, lazer: 200 };
  const cats = getAllCategories();

  const findNamesByRoleOrKeywords = (role, keywords) => {
    const matched = cats
      .filter((c) => c.role === role || keywords.some((kw) => (c.name || '').toLowerCase().includes(kw)))
      .map((c) => c.name);
    return matched.length > 0 ? Array.from(new Set(matched)) : [];
  };

  const petsCats = findNamesByRoleOrKeywords('pets', ['pets', 'gatos']);
  const mercadoCats = findNamesByRoleOrKeywords('mercado', ['mercado']);
  const deliveryCats = findNamesByRoleOrKeywords('delivery', ['delivery', 'fastfood']);
  const lazerCats = findNamesByRoleOrKeywords('lazer', ['lazer']);

  return [
    {
      id: 'budget_pets',
      name: 'Pets / Gatos (Ração, Areia, Veterinário)',
      icon: '🐾',
      color: '#ec4899',
      limit: parseFloat(b.pets) >= 0 ? parseFloat(b.pets) : 280,
      categories: petsCats.length ? petsCats : ['Pets / Gatos', 'Pets / Gatos: Ração', 'Pets / Gatos: Areia', 'Pets / Gatos: Veterinário'],
      legacyRole: 'pets',
      active: true,
      alertPct: null
    },
    {
      id: 'budget_mercado',
      name: 'Supermercado & Feira',
      icon: '🛒',
      color: '#22c55e',
      limit: parseFloat(b.mercado) >= 0 ? parseFloat(b.mercado) : 1200,
      categories: mercadoCats.length ? mercadoCats : ['Mercado'],
      legacyRole: 'mercado',
      active: true,
      alertPct: null
    },
    {
      id: 'budget_delivery',
      name: 'Delivery & Restaurantes',
      icon: '🛵',
      color: '#f97316',
      limit: parseFloat(b.delivery) >= 0 ? parseFloat(b.delivery) : 350,
      categories: deliveryCats.length ? deliveryCats : ['Fastfood / Delivery', 'Delivery'],
      legacyRole: 'delivery',
      active: true,
      alertPct: null
    },
    {
      id: 'budget_lazer',
      name: 'Lazer & Passeios',
      icon: '🍿',
      color: '#8b5cf6',
      limit: parseFloat(b.lazer) >= 0 ? parseFloat(b.lazer) : 200,
      categories: lazerCats.length ? lazerCats : ['Lazer'],
      legacyRole: 'lazer',
      active: true,
      alertPct: null
    }
  ];
}

function ensureBudgetsSetup() {
  if (!dbState) return false;
  let changed = false;

  if (!dbState.budgetSettings || typeof dbState.budgetSettings !== 'object') {
    dbState.budgetSettings = { ...DEFAULT_BUDGET_SETTINGS };
    changed = true;
  } else {
    if (isNaN(parseInt(dbState.budgetSettings.alertThresholdPct, 10))) {
      dbState.budgetSettings.alertThresholdPct = DEFAULT_BUDGET_SETTINGS.alertThresholdPct;
      changed = true;
    }
    if (dbState.budgetSettings.countMode !== 'all' && dbState.budgetSettings.countMode !== 'paid') {
      dbState.budgetSettings.countMode = 'all';
      changed = true;
    }
    if (typeof dbState.budgetSettings.showSummaryBar !== 'boolean') {
      dbState.budgetSettings.showSummaryBar = true;
      changed = true;
    }
    if (typeof dbState.budgetSettings.includeActiveCards !== 'boolean') {
      dbState.budgetSettings.includeActiveCards = true;
      changed = true;
    }
    if (typeof dbState.budgetSettings.enableAlertsAndBell !== 'boolean') {
      dbState.budgetSettings.enableAlertsAndBell = true;
      changed = true;
    }
  }

  if (!Array.isArray(dbState.budgetItems)) {
    dbState.budgetItems = buildDefaultBudgetItems(dbState.budgets);
    changed = true;
  } else {
    dbState.budgetItems.forEach((item, idx) => {
      if (!item.id) {
        item.id = `budget_item_${Date.now()}_${idx}`;
        changed = true;
      }
      if (!item.icon) {
        item.icon = '🎯';
        changed = true;
      }
      if (!item.color) {
        item.color = CATEGORY_FALLBACK_COLORS[idx % CATEGORY_FALLBACK_COLORS.length];
        changed = true;
      }
      if (!Array.isArray(item.categories)) {
        item.categories = [];
        changed = true;
      }
      if (typeof item.active !== 'boolean') {
        item.active = true;
        changed = true;
      }
      if (isNaN(parseFloat(item.limit)) || parseFloat(item.limit) < 0) {
        item.limit = 0;
        changed = true;
      }
    });
  }

  return changed;
}

function getBudgetSettings() {
  if (!dbState) return { ...DEFAULT_BUDGET_SETTINGS };
  if (!dbState.budgetSettings) ensureBudgetsSetup();
  return dbState.budgetSettings || { ...DEFAULT_BUDGET_SETTINGS };
}

function getBudgetItems() {
  if (!dbState) return buildDefaultBudgetItems();
  if (!Array.isArray(dbState.budgetItems)) ensureBudgetsSetup();
  return dbState.budgetItems || [];
}

function syncLegacyBudgetsFromItems() {
  if (!dbState) return;
  const items = getBudgetItems();
  const findLimit = (role, fallback) => {
    const found = items.find((i) => i.legacyRole === role || i.id === `budget_${role}`);
    return found ? (parseFloat(found.limit) || 0) : fallback;
  };
  const prev = dbState.budgets || DEFAULT_DATABASE.budgets;
  dbState.budgets = {
    pets: findLimit('pets', prev.pets || 280),
    mercado: findLimit('mercado', prev.mercado || 1200),
    delivery: findLimit('delivery', prev.delivery || 350),
    lazer: findLimit('lazer', prev.lazer || 200)
  };
}

function txMatchesBudgetItem(tx, item) {
  if (!tx || tx.tipo !== 'despesa' || !item) return false;
  const txCatLower = (tx.categoria || '').trim().toLowerCase();
  if (!txCatLower) return false;

  const linkedCats = Array.isArray(item.categories) ? item.categories : [];
  if (linkedCats.length > 0) {
    return linkedCats.some((c) => (c || '').trim().toLowerCase() === txCatLower);
  }

  // Fallback legado caso o teto ainda não tenha lista explícita
  if (item.legacyRole) {
    if (categoryHasRole(tx.categoria, item.legacyRole)) return true;
    if (item.legacyRole === 'pets') return txCatLower.includes('pets') || txCatLower.includes('gatos');
    if (item.legacyRole === 'mercado') return txCatLower.includes('mercado');
    if (item.legacyRole === 'delivery') return txCatLower.includes('delivery') || txCatLower.includes('fastfood');
    if (item.legacyRole === 'lazer') return txCatLower.includes('lazer');
  }
  return false;
}

// ============================================================
// 3.69 CONFIGURAÇÕES PERSONALIZÁVEIS DO DASHBOARD
// ============================================================

const DEFAULT_DASHBOARD_CONFIG = {
  overviewChartMode: 'categorias',      // 'categorias' | 'receita_despesa' | 'victor_rafa' | 'forma_pagamento'
  defaultChartStyle: 'doughnut',        // 'doughnut' | 'bar'
  defaultStatusFilter: 'all',           // 'all' | 'pago'
  coupleCompareBy: 'responsavel',       // 'responsavel' | 'lancadoPor'
  includeSharedInCoupleChart: false,    // se true inclui Casa e Gatos no gráfico de duelo
  widgets: {
    receitaDespesa: true,               // Card Receita x Despesa + evolução 6 meses
    victorVsRafa: true,                 // Card Duelo: Quem está gastando mais? Victor vs Rafaela
    categorias: true,                   // Gráfico principal + Ranking de Categorias
    responsaveis: true,                 // Distribuição por Responsável
    formaPagamento: true                // Distribuição por Forma de Pagamento
  }
};

function ensureDashboardConfigSetup() {
  if (!dbState) return false;
  let changed = false;

  if (!dbState.dashboardConfig || typeof dbState.dashboardConfig !== 'object') {
    dbState.dashboardConfig = JSON.parse(JSON.stringify(DEFAULT_DASHBOARD_CONFIG));
    changed = true;
  } else {
    const cfg = dbState.dashboardConfig;
    const validModes = ['categorias', 'receita_despesa', 'victor_rafa', 'forma_pagamento'];
    if (!validModes.includes(cfg.overviewChartMode)) {
      cfg.overviewChartMode = DEFAULT_DASHBOARD_CONFIG.overviewChartMode;
      changed = true;
    }
    if (cfg.defaultChartStyle !== 'doughnut' && cfg.defaultChartStyle !== 'bar') {
      cfg.defaultChartStyle = 'doughnut';
      changed = true;
    }
    if (cfg.defaultStatusFilter !== 'all' && cfg.defaultStatusFilter !== 'pago') {
      cfg.defaultStatusFilter = 'all';
      changed = true;
    }
    if (cfg.coupleCompareBy !== 'responsavel' && cfg.coupleCompareBy !== 'lancadoPor') {
      cfg.coupleCompareBy = 'responsavel';
      changed = true;
    }
    if (typeof cfg.includeSharedInCoupleChart !== 'boolean') {
      cfg.includeSharedInCoupleChart = false;
      changed = true;
    }
    if (!cfg.widgets || typeof cfg.widgets !== 'object') {
      cfg.widgets = { ...DEFAULT_DASHBOARD_CONFIG.widgets };
      changed = true;
    } else {
      Object.keys(DEFAULT_DASHBOARD_CONFIG.widgets).forEach((k) => {
        if (typeof cfg.widgets[k] !== 'boolean') {
          cfg.widgets[k] = DEFAULT_DASHBOARD_CONFIG.widgets[k];
          changed = true;
        }
      });
    }
  }

  return changed;
}

function getDashboardConfig() {
  if (!dbState) return JSON.parse(JSON.stringify(DEFAULT_DASHBOARD_CONFIG));
  if (!dbState.dashboardConfig) ensureDashboardConfigSetup();
  return dbState.dashboardConfig || JSON.parse(JSON.stringify(DEFAULT_DASHBOARD_CONFIG));
}

// ============================================================
// 3.7 RESERVAS & METAS (MÚLTIPLAS RESERVAS COM PRAZO)
// ============================================================

const PRIMARY_RESERVE_ID = 'res_emergencia';
const RESERVE_ICON_OPTIONS = ['🛡️', '🎯', '✈️', '🏠', '🚗', '🐱', '💍', '💻', '🎓', '🏥', '💰', '🏖️'];
const RESERVE_THEMES = {
  emerald: {
    label: 'Esmeralda',
    dot: 'bg-emerald-500',
    heroGradient: 'from-emerald-950 via-teal-900 to-emerald-900 border-emerald-400/20',
    progressBar: 'from-emerald-300 via-teal-300 to-cyan-300',
    cardSelected: 'border-emerald-500 bg-emerald-50/70 ring-2 ring-emerald-500/25',
    cardBar: 'bg-emerald-500',
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    iconBg: 'bg-emerald-100 text-emerald-700'
  },
  indigo: {
    label: 'Índigo',
    dot: 'bg-indigo-500',
    heroGradient: 'from-indigo-950 via-indigo-900 to-slate-900 border-indigo-400/20',
    progressBar: 'from-indigo-300 via-violet-300 to-sky-300',
    cardSelected: 'border-indigo-500 bg-indigo-50/70 ring-2 ring-indigo-500/25',
    cardBar: 'bg-indigo-500',
    badge: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    iconBg: 'bg-indigo-100 text-indigo-700'
  },
  sky: {
    label: 'Azul Céu',
    dot: 'bg-sky-500',
    heroGradient: 'from-sky-950 via-blue-900 to-cyan-900 border-sky-400/20',
    progressBar: 'from-sky-300 via-cyan-300 to-teal-200',
    cardSelected: 'border-sky-500 bg-sky-50/70 ring-2 ring-sky-500/25',
    cardBar: 'bg-sky-500',
    badge: 'bg-sky-100 text-sky-800 border-sky-200',
    iconBg: 'bg-sky-100 text-sky-700'
  },
  violet: {
    label: 'Violeta',
    dot: 'bg-violet-500',
    heroGradient: 'from-violet-950 via-purple-900 to-fuchsia-950 border-violet-400/20',
    progressBar: 'from-violet-300 via-fuchsia-300 to-pink-300',
    cardSelected: 'border-violet-500 bg-violet-50/70 ring-2 ring-violet-500/25',
    cardBar: 'bg-violet-500',
    badge: 'bg-violet-100 text-violet-800 border-violet-200',
    iconBg: 'bg-violet-100 text-violet-700'
  },
  amber: {
    label: 'Âmbar',
    dot: 'bg-amber-500',
    heroGradient: 'from-amber-950 via-orange-900 to-amber-900 border-amber-400/20',
    progressBar: 'from-amber-300 via-yellow-300 to-orange-300',
    cardSelected: 'border-amber-500 bg-amber-50/70 ring-2 ring-amber-500/25',
    cardBar: 'bg-amber-500',
    badge: 'bg-amber-100 text-amber-800 border-amber-200',
    iconBg: 'bg-amber-100 text-amber-700'
  },
  rose: {
    label: 'Rosa',
    dot: 'bg-rose-500',
    heroGradient: 'from-rose-950 via-pink-900 to-rose-900 border-rose-400/20',
    progressBar: 'from-rose-300 via-pink-300 to-orange-200',
    cardSelected: 'border-rose-500 bg-rose-50/70 ring-2 ring-rose-500/25',
    cardBar: 'bg-rose-500',
    badge: 'bg-rose-100 text-rose-800 border-rose-200',
    iconBg: 'bg-rose-100 text-rose-700'
  },
  teal: {
    label: 'Turquesa',
    dot: 'bg-teal-500',
    heroGradient: 'from-teal-950 via-cyan-900 to-teal-900 border-teal-400/20',
    progressBar: 'from-teal-300 via-emerald-300 to-cyan-200',
    cardSelected: 'border-teal-500 bg-teal-50/70 ring-2 ring-teal-500/25',
    cardBar: 'bg-teal-500',
    badge: 'bg-teal-100 text-teal-800 border-teal-200',
    iconBg: 'bg-teal-100 text-teal-700'
  }
};

let selectedReserveId = PRIMARY_RESERVE_ID;
let emergencyHistoryScope = 'selected'; // 'selected' | 'all'
let reserveModalCalculatedMonthly = 0;
let emergencyConfigCalculatedMonthly = 0;

function isEmergencyCategory(cat) {
  if (!cat) return false;
  const clean = cat.trim().toLowerCase();
  const emgName = getEmergencyCategoryName().trim().toLowerCase();
  return clean === EMERGENCY_CATEGORY.toLowerCase() || clean === emgName || categoryHasRole(cat, 'emergency');
}

function getReserveTheme(colorKey) {
  return RESERVE_THEMES[colorKey] || RESERVE_THEMES.emerald;
}

function getEmergencyFundConfig() {
  if (!dbState) {
    return {
      monthlySuggested: EMERGENCY_DEFAULT_SUGGESTED,
      goalAmount: 10000,
      initialBalance: 0,
      yieldLabel: 'Caixinha / CDB 100% CDI',
      targetDate: '',
      recurringDismissed: false
    };
  }
  if (!dbState.emergencyFund || typeof dbState.emergencyFund !== 'object') {
    dbState.emergencyFund = {
      monthlySuggested: EMERGENCY_DEFAULT_SUGGESTED,
      goalAmount: 10000,
      initialBalance: 0,
      yieldLabel: 'Caixinha / CDB 100% CDI',
      targetDate: '',
      recurringDismissed: false
    };
  }
  const cfg = dbState.emergencyFund;
  if (isNaN(parseFloat(cfg.monthlySuggested)) || parseFloat(cfg.monthlySuggested) <= 0) {
    cfg.monthlySuggested = EMERGENCY_DEFAULT_SUGGESTED;
  }
  if (isNaN(parseFloat(cfg.goalAmount)) || parseFloat(cfg.goalAmount) <= 0) {
    cfg.goalAmount = 10000;
  }
  if (isNaN(parseFloat(cfg.initialBalance)) || parseFloat(cfg.initialBalance) < 0) {
    cfg.initialBalance = 0;
  }
  if (!cfg.yieldLabel) {
    cfg.yieldLabel = 'Caixinha / CDB 100% CDI';
  }
  if (typeof cfg.targetDate !== 'string') {
    cfg.targetDate = '';
  }
  return cfg;
}

function normalizeReserveRecord(raw, isPrimaryFallback = false) {
  const isPrimary = !!(raw?.isPrimary || raw?.id === PRIMARY_RESERVE_ID || isPrimaryFallback);
  const monthlySuggested = parseFloat(raw?.monthlySuggested);
  const goalAmount = parseFloat(raw?.goalAmount);
  const initialBalance = parseFloat(raw?.initialBalance);
  const color = raw?.color && RESERVE_THEMES[raw.color] ? raw.color : (isPrimary ? 'emerald' : 'indigo');
  return {
    id: raw?.id || (isPrimary ? PRIMARY_RESERVE_ID : `res_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`),
    name: (raw?.name || (isPrimary ? 'Reserva de Emergência' : 'Nova Reserva')).trim(),
    icon: (raw?.icon || (isPrimary ? '🛡️' : '🎯')).trim(),
    color,
    goalAmount: !isNaN(goalAmount) && goalAmount > 0 ? Math.round(goalAmount * 100) / 100 : (isPrimary ? 10000 : 1000),
    targetDate: typeof raw?.targetDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.targetDate) ? raw.targetDate : '',
    monthlySuggested: !isNaN(monthlySuggested) && monthlySuggested > 0 ? Math.round(monthlySuggested * 100) / 100 : EMERGENCY_DEFAULT_SUGGESTED,
    initialBalance: !isNaN(initialBalance) && initialBalance >= 0 ? Math.round(initialBalance * 100) / 100 : 0,
    yieldLabel: (raw?.yieldLabel || 'Caixinha / CDB 100% CDI').trim(),
    isPrimary,
    createdAt: raw?.createdAt || new Date().toISOString()
  };
}

function getReservesList() {
  if (!dbState) {
    const cfg = getEmergencyFundConfig();
    return [normalizeReserveRecord({ ...cfg, id: PRIMARY_RESERVE_ID, name: 'Reserva de Emergência', icon: '🛡️', color: 'emerald', isPrimary: true }, true)];
  }
  if (!Array.isArray(dbState.reserves) || dbState.reserves.length === 0) {
    ensureEmergencyFundSetup();
  }
  return dbState.reserves || [];
}

function getReserveById(reserveId) {
  const list = getReservesList();
  return list.find((r) => r.id === reserveId) || list.find((r) => r.isPrimary) || list[0];
}

function syncLegacyEmergencyFundFromPrimary() {
  if (!dbState || !Array.isArray(dbState.reserves)) return;
  const primary = dbState.reserves.find((r) => r.id === PRIMARY_RESERVE_ID || r.isPrimary) || dbState.reserves[0];
  if (!primary) return;
  const cfg = getEmergencyFundConfig();
  cfg.monthlySuggested = primary.monthlySuggested;
  cfg.goalAmount = primary.goalAmount;
  cfg.initialBalance = primary.initialBalance;
  cfg.yieldLabel = primary.yieldLabel;
  cfg.targetDate = primary.targetDate || '';
  dbState.emergencyFund = cfg;
}

function getTransactionReserveId(tx) {
  const list = getReservesList();
  if (tx?.reserveId && list.some((r) => r.id === tx.reserveId)) {
    return tx.reserveId;
  }
  const primary = list.find((r) => r.id === PRIMARY_RESERVE_ID || r.isPrimary) || list[0];
  return primary ? primary.id : PRIMARY_RESERVE_ID;
}

/**
 * Calcula prazo, dias/meses restantes e aporte mensal necessário para atingir a meta na data alvo.
 */
function calculateReserveDeadlineStats(goalAmount, totalSaved, targetDateStr, monthlySuggested = 0) {
  const goal = Math.max(1, parseFloat(goalAmount) || 0);
  const saved = Math.max(0, parseFloat(totalSaved) || 0);
  const remainingAmount = Math.max(0, Math.round((goal - saved) * 100) / 100);
  const goalReached = remainingAmount <= 0;
  const suggested = Math.max(0, parseFloat(monthlySuggested) || 0);
  const monthsAtCurrentPace = !goalReached && suggested > 0 ? Math.ceil(remainingAmount / suggested) : 0;

  if (!targetDateStr || !/^\d{4}-\d{2}-\d{2}$/.test(targetDateStr)) {
    return {
      hasTargetDate: false,
      targetDate: '',
      targetDateBr: '',
      remainingAmount,
      goalReached,
      diffDays: null,
      monthsRemaining: null,
      isOverdue: false,
      isToday: false,
      requiredMonthly: 0,
      projectedAtTarget: saved,
      onTrack: goalReached,
      timeLeftLabel: goalReached ? 'Meta atingida!' : 'Sem data definida',
      monthsAtCurrentPace
    };
  }

  const [y, m, d] = targetDateStr.split('-').map((n) => parseInt(n, 10));
  const targetDate = new Date(y, m - 1, d);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffDays = Math.round((targetDate.getTime() - today.getTime()) / 86400000);
  const isOverdue = !goalReached && diffDays < 0;
  const isToday = diffDays === 0;
  const monthsRemaining = diffDays <= 0 ? 0 : Math.max(1, Math.round(diffDays / 30.4375));
  const monthsForCalc = diffDays <= 0 ? 1 : monthsRemaining;
  const requiredMonthly = goalReached
    ? 0
    : Math.ceil((remainingAmount / monthsForCalc) * 100) / 100;
  const projectedAtTarget = Math.round((saved + suggested * monthsRemaining) * 100) / 100;
  const onTrack = goalReached || (!isOverdue && projectedAtTarget >= goal - 0.01);

  let timeLeftLabel = '';
  if (goalReached) {
    timeLeftLabel = 'Meta atingida!';
  } else if (isOverdue) {
    const overdueDays = Math.abs(diffDays);
    timeLeftLabel = overdueDays === 1 ? 'Prazo venceu ontem' : `Prazo vencido há ${overdueDays} dias`;
  } else if (isToday) {
    timeLeftLabel = 'Prazo é hoje';
  } else if (diffDays < 30) {
    timeLeftLabel = diffDays === 1 ? 'Falta 1 dia' : `Faltam ${diffDays} dias`;
  } else if (monthsRemaining === 1) {
    timeLeftLabel = 'Falta ~1 mês';
  } else if (monthsRemaining < 12) {
    timeLeftLabel = `Faltam ${monthsRemaining} meses`;
  } else {
    const yrs = Math.floor(monthsRemaining / 12);
    const remM = monthsRemaining % 12;
    const yrsTxt = yrs === 1 ? '1 ano' : `${yrs} anos`;
    if (remM > 0) {
      timeLeftLabel = `Faltam ${yrsTxt} e ${remM} ${remM === 1 ? 'mês' : 'meses'}`;
    } else {
      timeLeftLabel = yrs === 1 ? 'Falta 1 ano' : `Faltam ${yrsTxt}`;
    }
  }

  return {
    hasTargetDate: true,
    targetDate: targetDateStr,
    targetDateBr: formatDateBr(targetDateStr),
    remainingAmount,
    goalReached,
    diffDays,
    monthsRemaining,
    isOverdue,
    isToday,
    requiredMonthly,
    projectedAtTarget,
    onTrack,
    timeLeftLabel,
    monthsAtCurrentPace
  };
}

/**
 * Garante que a configuração das Reservas (incluindo a Reserva de Emergência principal)
 * e sua conta fixa prioritária estejam inicializadas mesmo em bancos antigos.
 */
function ensureEmergencyFundSetup() {
  if (!dbState) return false;
  let changed = false;
  if (!dbState.emergencyFund || typeof dbState.emergencyFund !== 'object') {
    getEmergencyFundConfig();
    changed = true;
  }
  const cfg = getEmergencyFundConfig();

  if (!Array.isArray(dbState.reserves) || dbState.reserves.length === 0) {
    dbState.reserves = [
      normalizeReserveRecord({
        id: PRIMARY_RESERVE_ID,
        name: 'Reserva de Emergência',
        icon: '🛡️',
        color: 'emerald',
        goalAmount: cfg.goalAmount,
        targetDate: cfg.targetDate || '',
        monthlySuggested: cfg.monthlySuggested,
        initialBalance: cfg.initialBalance,
        yieldLabel: cfg.yieldLabel,
        isPrimary: true
      }, true)
    ];
    changed = true;
  } else {
    let hasPrimary = false;
    dbState.reserves = dbState.reserves.map((item, idx) => {
      const normalized = normalizeReserveRecord(item, idx === 0 && item?.id === PRIMARY_RESERVE_ID);
      if (normalized.id === PRIMARY_RESERVE_ID || normalized.isPrimary) {
        normalized.isPrimary = true;
        hasPrimary = true;
      }
      return normalized;
    });
    if (!hasPrimary) {
      dbState.reserves[0].isPrimary = true;
      changed = true;
    }
  }

  syncLegacyEmergencyFundFromPrimary();

  if (!dbState.reserves.some((r) => r.id === selectedReserveId)) {
    const primary = dbState.reserves.find((r) => r.isPrimary) || dbState.reserves[0];
    selectedReserveId = primary ? primary.id : PRIMARY_RESERVE_ID;
  }

  if (!Array.isArray(dbState.recurringBills)) {
    dbState.recurringBills = JSON.parse(JSON.stringify(DEFAULT_RECURRING_BILLS));
    changed = true;
  } else if (!cfg.recurringDismissed) {
    const hasEmergencyBill = dbState.recurringBills.some(
      (b) => b.id === 'rec_reserva_emergencia' || isEmergencyCategory(b.categoria)
    );
    if (!hasEmergencyBill) {
      dbState.recurringBills.unshift({
        id: 'rec_reserva_emergencia',
        descricao: 'Reserva de Emergência',
        diaVencimento: 5,
        valor: cfg.monthlySuggested || EMERGENCY_DEFAULT_SUGGESTED,
        categoria: EMERGENCY_CATEGORY,
        responsavel: 'Casa',
        formaPagamento: 'pix',
        ativo: true
      });
      changed = true;
    }
  }
  return changed;
}

/**
 * Calcula todos os indicadores de UMA reserva específica a partir das transações vinculadas.
 */
function getReserveSummary(reserveId = selectedReserveId, targetMonthId = currentMonth) {
  const reserve = getReserveById(reserveId);
  const allReserveTxs = (dbState?.transactions || []).filter((tx) => isEmergencyCategory(tx.categoria));
  const txs = allReserveTxs.filter((tx) => getTransactionReserveId(tx) === reserve.id);

  const sortedTxs = [...txs].sort((a, b) => {
    const dA = getTransactionDueDate(a);
    const dB = getTransactionDueDate(b);
    return dB.localeCompare(dA);
  });

  let confirmedDeposits = 0;
  let pendingDeposits = 0;
  let confirmedWithdrawals = 0;
  let depositCount = 0;
  let withdrawalCount = 0;

  let monthSavedConfirmed = 0;
  let monthSavedPending = 0;
  let monthWithdrawn = 0;

  sortedTxs.forEach((tx) => {
    const val = parseFloat(tx.valor) || 0;
    const isConfirmed = tx.status === 'pago' || tx.status === 'recebido';
    const isWithdrawal = tx.tipo === 'receita' || tx.emergencyAction === 'resgate';

    if (isWithdrawal) {
      withdrawalCount++;
      if (isConfirmed) confirmedWithdrawals += val;
      if (tx.mes === targetMonthId && isConfirmed) monthWithdrawn += val;
    } else {
      depositCount++;
      if (isConfirmed) {
        confirmedDeposits += val;
        if (tx.mes === targetMonthId) monthSavedConfirmed += val;
      } else {
        pendingDeposits += val;
        if (tx.mes === targetMonthId) monthSavedPending += val;
      }
    }
  });

  confirmedDeposits = Math.round(confirmedDeposits * 100) / 100;
  pendingDeposits = Math.round(pendingDeposits * 100) / 100;
  confirmedWithdrawals = Math.round(confirmedWithdrawals * 100) / 100;
  monthSavedConfirmed = Math.round(monthSavedConfirmed * 100) / 100;
  monthSavedPending = Math.round(monthSavedPending * 100) / 100;
  monthWithdrawn = Math.round(monthWithdrawn * 100) / 100;

  const initialBalance = parseFloat(reserve.initialBalance) || 0;
  const totalSaved = Math.max(0, Math.round((initialBalance + confirmedDeposits - confirmedWithdrawals) * 100) / 100);
  const goalAmount = Math.max(1, parseFloat(reserve.goalAmount) || 10000);
  const progressPercent = Math.min(100, Math.round((totalSaved / goalAmount) * 1000) / 10);

  const essentialMonthly = (dbState?.recurringBills || [])
    .filter((b) => !isEmergencyCategory(b.categoria) && b.id !== 'rec_reserva_emergencia')
    .reduce((acc, b) => acc + (parseFloat(b.valor) || 0), 0);
  const monthsCovered = essentialMonthly > 0 ? Math.round((totalSaved / essentialMonthly) * 10) / 10 : 0;

  const suggested = parseFloat(reserve.monthlySuggested) || EMERGENCY_DEFAULT_SUGGESTED;
  const projection12m = Math.round((totalSaved + suggested * 12) * 100) / 100;
  const deadline = calculateReserveDeadlineStats(goalAmount, totalSaved, reserve.targetDate, suggested);

  return {
    reserve,
    cfg: reserve,
    allTxs: sortedTxs,
    initialBalance,
    confirmedDeposits,
    pendingDeposits,
    confirmedWithdrawals,
    totalSaved,
    goalAmount,
    progressPercent,
    essentialMonthly: Math.round(essentialMonthly * 100) / 100,
    monthsCovered,
    suggested,
    projection12m,
    depositCount,
    withdrawalCount,
    monthSavedConfirmed,
    monthSavedPending,
    monthWithdrawn,
    monthHasConfirmedDeposit: monthSavedConfirmed > 0,
    deadline
  };
}

/**
 * Calcula o panorama consolidado de todas as reservas cadastradas.
 */
function getAllReservesOverview(targetMonthId = currentMonth) {
  const list = getReservesList();
  const summaries = list.map((r) => getReserveSummary(r.id, targetMonthId));

  const totalSavedAll = Math.round(summaries.reduce((acc, s) => acc + s.totalSaved, 0) * 100) / 100;
  const totalGoalAll = Math.round(summaries.reduce((acc, s) => acc + s.goalAmount, 0) * 100) / 100;
  const totalMonthConfirmedAll = Math.round(summaries.reduce((acc, s) => acc + s.monthSavedConfirmed, 0) * 100) / 100;
  const totalMonthPendingAll = Math.round(summaries.reduce((acc, s) => acc + s.monthSavedPending, 0) * 100) / 100;
  const totalSuggestedAll = Math.round(summaries.reduce((acc, s) => acc + s.suggested, 0) * 100) / 100;
  const overallProgressPercent = totalGoalAll > 0 ? Math.min(100, Math.round((totalSavedAll / totalGoalAll) * 1000) / 10) : 0;

  const allTxs = (dbState?.transactions || [])
    .filter((tx) => isEmergencyCategory(tx.categoria))
    .sort((a, b) => getTransactionDueDate(b).localeCompare(getTransactionDueDate(a)));

  const primarySummary = summaries.find((s) => s.reserve.isPrimary) || summaries[0];

  return {
    reserves: summaries,
    primarySummary,
    count: summaries.length,
    totalSavedAll,
    totalGoalAll,
    totalMonthConfirmedAll,
    totalMonthPendingAll,
    totalSuggestedAll,
    overallProgressPercent,
    allTxs
  };
}

/**
 * Mantém compatibilidade com chamadas existentes (Dashboard, IA, etc.), retornando
 * os dados da reserva principal enriquecidos com o panorama consolidado de todas as reservas.
 */
function getEmergencyFundSummary(targetMonthId = currentMonth) {
  const overview = getAllReservesOverview(targetMonthId);
  return {
    ...overview.primarySummary,
    overview
  };
}

function getDefaultReserveDescription(reserve, action = 'deposito') {
  const isPrimary = reserve && (reserve.isPrimary || reserve.id === PRIMARY_RESERVE_ID);
  const name = reserve?.name || 'Reserva de Emergência';
  if (action === 'resgate') {
    return isPrimary ? `Resgate ${name}` : `Resgate: ${name}`;
  }
  return isPrimary ? name : `Reserva: ${name}`;
}

window.selectReserve = function(reserveId) {
  const list = getReservesList();
  if (!list.some((r) => r.id === reserveId)) return;
  selectedReserveId = reserveId;

  const reserve = getReserveById(reserveId);
  const action = document.querySelector('input[name="emergency-action"]:checked')?.value || 'deposito';
  const valorEl = document.getElementById('emergency-valor');
  const descEl = document.getElementById('emergency-desc');
  if (valorEl) valorEl.value = formatInputDecimalBR(reserve.monthlySuggested);
  if (descEl) descEl.value = getDefaultReserveDescription(reserve, action);

  renderEmergencyTab();
};

window.openReserveInTab = function(reserveId) {
  if (reserveId) selectedReserveId = reserveId;
  switchTab('emergency');
  const reserve = getReserveById(selectedReserveId);
  const valorEl = document.getElementById('emergency-valor');
  const descEl = document.getElementById('emergency-desc');
  if (valorEl && reserve) valorEl.value = formatInputDecimalBR(reserve.monthlySuggested);
  if (descEl && reserve) descEl.value = getDefaultReserveDescription(reserve, 'deposito');
  renderEmergencyTab();
};

window.setEmergencyHistoryScope = function(scope) {
  emergencyHistoryScope = scope === 'all' ? 'all' : 'selected';
  renderEmergencyTab();
};

/**
 * Renderiza a aba dedicada de Reservas & Metas (com suporte a múltiplas reservas e prazos)
 */
function renderEmergencyTab() {
  if (!dbState) return;
  const overview = getAllReservesOverview(currentMonth);
  const summary = getReserveSummary(selectedReserveId, currentMonth);
  const reserve = summary.reserve;
  const theme = getReserveTheme(reserve.color);
  const monthObj = MONTHS_LIST.find((m) => m.id === currentMonth);
  const monthShort = monthObj ? monthObj.short : currentMonth;

  // Badges de pendência na navegação (indica se ainda não houve aporte confirmado no mês em nenhuma reserva)
  const anyDepositThisMonth = overview.totalMonthConfirmedAll > 0;
  const badgeD = document.getElementById('badge-emergency-pending-desktop');
  const badgeM = document.getElementById('badge-emergency-pending-mobile');
  if (badgeD) {
    if (!anyDepositThisMonth) badgeD.classList.remove('hidden');
    else badgeD.classList.add('hidden');
  }
  if (badgeM) {
    if (!anyDepositThisMonth) badgeM.classList.remove('hidden');
    else badgeM.classList.add('hidden');
  }

  // 1. Cabeçalho Consolidado & Grid de Cards de Reservas
  const countBadgeEl = document.getElementById('reserves-count-badge');
  const consolidatedEl = document.getElementById('reserves-consolidated-summary');
  const gridEl = document.getElementById('reserves-cards-grid');

  if (countBadgeEl) {
    countBadgeEl.textContent = overview.count === 1 ? '1 reserva ativa' : `${overview.count} reservas ativas`;
  }
  if (consolidatedEl) {
    consolidatedEl.innerHTML = `Total acumulado em todas as reservas: <strong class="text-slate-900">${formatBRL(overview.totalSavedAll)}</strong> de <strong class="text-slate-700">${formatBRL(overview.totalGoalAll)}</strong> (${overview.overallProgressPercent.toFixed(1)}%)`;
  }

  if (gridEl) {
    gridEl.innerHTML = overview.reserves.map((item) => {
      const r = item.reserve;
      const t = getReserveTheme(r.color);
      const isSelected = r.id === reserve.id;
      const dl = item.deadline;

      let deadlineTag = '';
      if (dl.goalReached) {
        deadlineTag = `<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">🎉 Meta atingida</span>`;
      } else if (dl.hasTargetDate) {
        const tagCls = dl.isOverdue
          ? 'bg-rose-100 text-rose-700 border-rose-200'
          : (dl.onTrack ? 'bg-teal-50 text-teal-800 border-teal-200' : 'bg-amber-50 text-amber-800 border-amber-200');
        deadlineTag = `<span class="text-[10px] font-bold px-2 py-0.5 rounded-full border ${tagCls}">📅 ${dl.targetDateBr}</span>`;
      } else if (r.isPrimary) {
        deadlineTag = `<span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${t.badge} border">Principal</span>`;
      }

      const paceLine = dl.goalReached
        ? `<span class="text-emerald-700 font-semibold">Objetivo concluído!</span>`
        : dl.hasTargetDate
          ? `<span class="${dl.isOverdue ? 'text-rose-600' : 'text-slate-600'} font-medium">${dl.timeLeftLabel} • <strong class="text-slate-800">${formatBRL(dl.requiredMonthly)}/mês</strong></span>`
          : `<span class="text-slate-500">Sugerido: <strong class="text-slate-700">${formatBRL(item.suggested)}/mês</strong></span>`;

      return `
        <div onclick="selectReserve('${r.id}')" class="cursor-pointer rounded-2xl p-3.5 border-2 transition-all active:scale-[0.99] flex flex-col justify-between gap-2.5 ${isSelected ? t.cardSelected + ' shadow-sm' : 'border-slate-200/80 bg-slate-50/50 hover:bg-white hover:border-slate-300'}">
          <div class="flex items-start justify-between gap-2">
            <div class="flex items-center gap-2.5 min-w-0">
              <div class="w-9 h-9 rounded-xl ${t.iconBg} flex items-center justify-center text-base shrink-0">
                ${escapeHTML(r.icon)}
              </div>
              <div class="min-w-0">
                <p class="text-xs sm:text-sm font-extrabold text-slate-900 truncate">${escapeHTML(r.name)}</p>
                <div class="flex items-center gap-1.5 flex-wrap mt-0.5">${deadlineTag}</div>
              </div>
            </div>
            <button type="button" onclick="event.stopPropagation(); openReserveModal('${r.id}')" class="w-7 h-7 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-white/80 flex items-center justify-center shrink-0 transition" title="Editar reserva">
              <i class="fa-solid fa-pen text-[11px]"></i>
            </button>
          </div>

          <div class="space-y-1.5">
            <div class="flex items-baseline justify-between gap-2">
              <span class="text-base font-extrabold font-display text-slate-900">${formatBRL(item.totalSaved)}</span>
              <span class="text-[11px] font-semibold text-slate-500">de ${formatBRL(item.goalAmount)} (${item.progressPercent.toFixed(0)}%)</span>
            </div>
            <div class="w-full h-2 bg-slate-200/80 rounded-full overflow-hidden">
              <div class="h-full ${t.cardBar} rounded-full transition-all duration-500" style="width: ${item.progressPercent}%;"></div>
            </div>
            <div class="text-[11px] flex items-center justify-between gap-1 pt-0.5">
              ${paceLine}
            </div>
          </div>
        </div>
      `;
    }).join('') + `
      <button type="button" onclick="openReserveModal()" class="rounded-2xl p-4 border-2 border-dashed border-slate-300 hover:border-emerald-400 bg-slate-50/40 hover:bg-emerald-50/40 transition-all flex flex-col items-center justify-center gap-1.5 text-slate-500 hover:text-emerald-700 min-h-[124px] group">
        <div class="w-9 h-9 rounded-xl bg-white border border-slate-200 group-hover:border-emerald-300 group-hover:bg-emerald-100 flex items-center justify-center text-sm shadow-2xs transition">
          <i class="fa-solid fa-plus"></i>
        </div>
        <span class="text-xs font-bold">Criar Nova Reserva</span>
        <span class="text-[10px] text-slate-400 group-hover:text-emerald-600">Com nome, meta e data alvo</span>
      </button>
    `;
  }

  // 2. Hero Card da Reserva Selecionada
  const heroCardEl = document.getElementById('emergency-hero-card');
  const heroIconEl = document.getElementById('emergency-hero-icon');
  const heroBadgeTextEl = document.getElementById('emergency-hero-badge-text');
  const heroTitleEl = document.getElementById('emergency-hero-title');
  const totalEl = document.getElementById('emergency-total-saved');
  const goalLabelEl = document.getElementById('emergency-goal-label');
  const monthsCoveredEl = document.getElementById('emergency-months-covered');
  const progressBarEl = document.getElementById('emergency-progress-bar');
  const statusPillEl = document.getElementById('emergency-month-status-pill');
  const targetDatePillEl = document.getElementById('emergency-target-date-pill');
  const paceNoteEl = document.getElementById('emergency-pace-note');
  const quickSaveLabelEl = document.getElementById('btn-emergency-quick-save-label');
  const yieldDisplayEl = document.getElementById('emergency-yield-display');

  if (heroCardEl) {
    heroCardEl.className = `bg-gradient-to-br ${theme.heroGradient} rounded-3xl p-5 sm:p-7 text-white shadow-xl relative overflow-hidden border transition-all duration-300`;
  }
  if (heroIconEl) heroIconEl.textContent = reserve.icon || '🛡️';
  if (heroBadgeTextEl) {
    heroBadgeTextEl.textContent = reserve.isPrimary ? '1º • Pague-se Primeiro' : 'Meta Personalizada';
  }
  if (heroTitleEl) heroTitleEl.textContent = `Total Guardado • ${reserve.name}`;
  if (totalEl) totalEl.textContent = formatBRL(summary.totalSaved);
  if (goalLabelEl) goalLabelEl.textContent = `Meta: ${formatBRL(summary.goalAmount)} (${summary.progressPercent.toFixed(1)}%)`;

  if (monthsCoveredEl) {
    if (summary.deadline.goalReached) {
      monthsCoveredEl.textContent = '🎉 Meta 100% alcançada!';
    } else if (summary.deadline.hasTargetDate) {
      monthsCoveredEl.textContent = `Faltam ${formatBRL(summary.deadline.remainingAmount)} • ${summary.deadline.timeLeftLabel}`;
    } else if (reserve.isPrimary) {
      monthsCoveredEl.textContent = `Cobre ${summary.monthsCovered.toFixed(1)} meses de contas`;
    } else {
      monthsCoveredEl.textContent = `Faltam ${formatBRL(summary.deadline.remainingAmount)} para a meta`;
    }
  }

  if (progressBarEl) {
    progressBarEl.className = `h-full bg-gradient-to-r ${theme.progressBar} rounded-full transition-all duration-500`;
    progressBarEl.style.width = `${summary.progressPercent}%`;
  }
  if (yieldDisplayEl) yieldDisplayEl.textContent = reserve.yieldLabel;

  if (targetDatePillEl) {
    if (summary.deadline.hasTargetDate) {
      targetDatePillEl.classList.remove('hidden');
      if (summary.deadline.goalReached) {
        targetDatePillEl.textContent = `🎉 Alvo ${summary.deadline.targetDateBr} concluído!`;
        targetDatePillEl.className = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-400/25 text-emerald-100 border border-emerald-300/40';
      } else if (summary.deadline.isOverdue) {
        targetDatePillEl.textContent = `⚠️ Data alvo: ${summary.deadline.targetDateBr} (${summary.deadline.timeLeftLabel})`;
        targetDatePillEl.className = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-400/25 text-rose-100 border border-rose-300/40';
      } else {
        targetDatePillEl.textContent = `🎯 Meta até ${summary.deadline.targetDateBr} • ${summary.deadline.timeLeftLabel}`;
        targetDatePillEl.className = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/15 text-white border border-white/25';
      }
    } else {
      targetDatePillEl.classList.add('hidden');
    }
  }

  if (paceNoteEl) {
    if (summary.deadline.hasTargetDate && !summary.deadline.goalReached) {
      paceNoteEl.classList.remove('hidden');
      if (summary.deadline.isOverdue) {
        paceNoteEl.innerHTML = `Ainda faltam <strong>${formatBRL(summary.deadline.remainingAmount)}</strong>. Ajuste a data alvo ou registre um aporte.`;
      } else if (summary.deadline.onTrack) {
        paceNoteEl.innerHTML = `✅ No ritmo sugerido (${formatBRL(summary.suggested)}/mês) você atinge a meta dentro do prazo! Necessário mínimo: <strong>${formatBRL(summary.deadline.requiredMonthly)}/mês</strong>.`;
      } else {
        paceNoteEl.innerHTML = `⚡ Para chegar em <strong>${formatBRL(summary.goalAmount)}</strong> até <strong>${summary.deadline.targetDateBr}</strong>, guarde cerca de <strong>${formatBRL(summary.deadline.requiredMonthly)}/mês</strong>.`;
      }
    } else {
      paceNoteEl.classList.add('hidden');
    }
  }

  if (quickSaveLabelEl) {
    quickSaveLabelEl.textContent = summary.monthHasConfirmedDeposit
      ? `+ Guardar mais ${formatBRL(summary.suggested)}`
      : `Guardar ${formatBRL(summary.suggested)} Agora`;
  }
  if (statusPillEl) {
    if (summary.monthHasConfirmedDeposit) {
      statusPillEl.textContent = `✅ ${formatBRL(summary.monthSavedConfirmed)} guardado em ${monthShort}!`;
      statusPillEl.className = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-400/25 text-emerald-100 border border-emerald-300/40';
    } else if (summary.monthSavedPending > 0) {
      statusPillEl.textContent = `⏳ ${formatBRL(summary.monthSavedPending)} programado em ${monthShort}`;
      statusPillEl.className = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-400/20 text-amber-200 border border-amber-300/30';
    } else {
      statusPillEl.textContent = `⏳ Sugestão de ${monthShort}: ${formatBRL(summary.suggested)}`;
      statusPillEl.className = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-400/20 text-amber-200 border border-amber-300/30';
    }
  }

  // 3. 4 Mini KPIs da Reserva Selecionada
  const kpiMonth = document.getElementById('emergency-kpi-month');
  const kpiMonthSub = document.getElementById('emergency-kpi-month-sub');
  const kpiSuggTitle = document.getElementById('emergency-kpi-suggested-title');
  const kpiSugg = document.getElementById('emergency-kpi-suggested');
  const kpiSuggSub = document.getElementById('emergency-kpi-suggested-sub');
  const kpiProjTitle = document.getElementById('emergency-kpi-proj-title');
  const kpiProj12 = document.getElementById('emergency-kpi-proj12');
  const kpiProjSub = document.getElementById('emergency-kpi-proj-sub');
  const kpiCounts = document.getElementById('emergency-kpi-counts');
  const kpiInitSub = document.getElementById('emergency-kpi-initial-sub');

  if (kpiMonth) kpiMonth.textContent = formatBRL(summary.monthSavedConfirmed);
  if (kpiMonthSub) {
    kpiMonthSub.textContent = summary.monthSavedPending > 0
      ? `${monthShort} • +${formatBRL(summary.monthSavedPending)} pendente`
      : `Confirmado em ${monthShort}`;
  }

  if (summary.deadline.hasTargetDate && !summary.deadline.goalReached) {
    if (kpiSuggTitle) kpiSuggTitle.textContent = 'Necessário p/ Prazo';
    if (kpiSugg) kpiSugg.textContent = `${formatBRL(summary.deadline.requiredMonthly)}/mês`;
    if (kpiSuggSub) kpiSuggSub.textContent = `Sugerido atual: ${formatBRL(summary.suggested)}/mês`;
  } else {
    if (kpiSuggTitle) kpiSuggTitle.textContent = 'Valor Sugerido / Mês';
    if (kpiSugg) kpiSugg.textContent = formatBRL(summary.suggested);
    if (kpiSuggSub) kpiSuggSub.textContent = reserve.isPrimary ? 'Prioridade #1 todo mês' : 'Aporte mensal planejado';
  }

  if (summary.deadline.hasTargetDate) {
    if (kpiProjTitle) kpiProjTitle.textContent = 'Data Alvo da Meta';
    if (kpiProj12) kpiProj12.textContent = summary.deadline.targetDateBr;
    if (kpiProjSub) kpiProjSub.textContent = summary.deadline.timeLeftLabel;
  } else {
    if (kpiProjTitle) kpiProjTitle.textContent = 'Projeção em 12 Meses';
    if (kpiProj12) kpiProj12.textContent = formatBRL(summary.projection12m);
    if (kpiProjSub) {
      kpiProjSub.textContent = summary.deadline.goalReached
        ? 'Meta já concluída!'
        : (summary.deadline.monthsAtCurrentPace > 0 ? `Bate a meta em ~${summary.deadline.monthsAtCurrentPace} meses` : 'Mantendo o valor sugerido');
    }
  }

  if (kpiCounts) {
    kpiCounts.textContent = summary.deadline.goalReached ? 'R$ 0,00 🎉' : formatBRL(summary.deadline.remainingAmount);
  }
  if (kpiInitSub) {
    kpiInitSub.textContent = `${summary.depositCount} aporte(s) / ${summary.withdrawalCount} resgate(s) • Inicial: ${formatBRL(summary.initialBalance)}`;
  }

  // 4. Formulário de Movimentação (seletor de reserva + defaults)
  const formTitleEl = document.getElementById('emergency-form-title');
  if (formTitleEl) formTitleEl.textContent = `Movimentar • ${reserve.name}`;

  const reserveSelectEl = document.getElementById('emergency-reserve-select');
  if (reserveSelectEl) {
    reserveSelectEl.innerHTML = overview.reserves.map((item) => {
      const r = item.reserve;
      const dateInfo = item.deadline.hasTargetDate ? ` • Meta até ${item.deadline.targetDateBr}` : '';
      return `<option value="${r.id}">${escapeHTML(r.icon)} ${escapeHTML(r.name)} (${formatBRL(item.totalSaved)} / ${formatBRL(item.goalAmount)}${dateInfo})</option>`;
    }).join('');
    reserveSelectEl.value = reserve.id;
  }

  const valorLabelEl = document.getElementById('emergency-valor-label');
  if (valorLabelEl) {
    const extraNeeded = summary.deadline.hasTargetDate && !summary.deadline.goalReached && Math.abs(summary.deadline.requiredMonthly - summary.suggested) > 1
      ? ` • p/ prazo: ${formatBRL(summary.deadline.requiredMonthly)}`
      : '';
    valorLabelEl.textContent = `Valor (R$) — sugerido ${formatBRL(summary.suggested)}${extraNeeded}`;
  }

  const quickAmtsEl = document.getElementById('emergency-quick-amounts');
  if (quickAmtsEl) {
    const quickVals = Array.from(new Set([
      50,
      summary.suggested,
      summary.deadline.hasTargetDate && !summary.deadline.goalReached && summary.deadline.requiredMonthly > 0 ? summary.deadline.requiredMonthly : null,
      200,
      500
    ].filter((v) => v && v > 0))).sort((a, b) => a - b).slice(0, 5);

    quickAmtsEl.innerHTML = quickVals.map((v) => {
      const isSugg = Math.abs(v - summary.suggested) < 0.01;
      const isReq = summary.deadline.hasTargetDate && !summary.deadline.goalReached && Math.abs(v - summary.deadline.requiredMonthly) < 0.01;
      const label = isReq && !isSugg ? `${formatBRL(v)} 🎯` : (isSugg ? `${formatBRL(v)} ⭐` : formatBRL(v));
      const cls = (isSugg || isReq)
        ? 'px-2 py-0.5 text-[11px] font-bold rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-800 border border-emerald-200 transition'
        : 'px-2 py-0.5 text-[11px] font-semibold rounded-lg bg-slate-100 hover:bg-emerald-100 text-slate-700 hover:text-emerald-800 transition';
      return `<button type="button" onclick="setEmergencyQuickAmount(${v})" class="${cls}">${label}</button>`;
    }).join('');
  }

  const mesSelect = document.getElementById('emergency-mes');
  if (mesSelect) {
    if (mesSelect.options && mesSelect.options.length !== MONTHS_LIST.length) {
      mesSelect.innerHTML = MONTHS_LIST.map((m) => `<option value="${m.id}">${m.label}</option>`).join('');
    }
    mesSelect.value = currentMonth;
  }
  const dataInput = document.getElementById('emergency-data');
  if (dataInput && (!dataInput.value || !dataInput.value.startsWith(currentMonth))) {
    const today = new Date();
    const todayMonth = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
    dataInput.value = currentMonth === todayMonth
      ? today.toISOString().split('T')[0]
      : buildDateForMonth(currentMonth, 5);
  }
  const valorInput = document.getElementById('emergency-valor');
  if (valorInput && (!valorInput.value || valorInput.value.trim() === '')) {
    valorInput.value = formatInputDecimalBR(summary.suggested);
  }
  const descInput = document.getElementById('emergency-desc');
  if (descInput && (!descInput.value || descInput.value.trim() === '')) {
    const action = document.querySelector('input[name="emergency-action"]:checked')?.value || 'deposito';
    descInput.value = getDefaultReserveDescription(reserve, action);
  }

  // 5. Card de Configurações da Reserva Selecionada
  const cfgTitleEl = document.getElementById('emergency-cfg-title');
  const cfgSubEl = document.getElementById('emergency-cfg-subtitle');
  const cfgDeleteBtn = document.getElementById('emergency-cfg-delete-btn');
  const btnSixMonths = document.getElementById('btn-six-months-goal');
  const cfgName = document.getElementById('emergency-cfg-name');
  const cfgSugg = document.getElementById('emergency-cfg-suggested');
  const cfgGoal = document.getElementById('emergency-cfg-goal');
  const cfgTargetDate = document.getElementById('emergency-cfg-target-date');
  const cfgInit = document.getElementById('emergency-cfg-initial');
  const cfgYield = document.getElementById('emergency-cfg-yield');

  if (cfgTitleEl) cfgTitleEl.textContent = `Configurar • ${reserve.icon} ${reserve.name}`;
  if (cfgSubEl) cfgSubEl.textContent = reserve.isPrimary ? 'Reserva principal (Pague-se Primeiro).' : 'Personalize nome, meta e prazo desta reserva.';
  if (cfgDeleteBtn) {
    if (reserve.isPrimary) cfgDeleteBtn.classList.add('hidden');
    else cfgDeleteBtn.classList.remove('hidden');
  }
  if (btnSixMonths) {
    if (reserve.isPrimary) btnSixMonths.classList.remove('hidden');
    else btnSixMonths.classList.add('hidden');
  }

  if (cfgName) cfgName.value = reserve.name;
  if (cfgSugg) cfgSugg.value = formatInputDecimalBR(summary.suggested);
  if (cfgGoal) cfgGoal.value = formatInputDecimalBR(summary.goalAmount);
  if (cfgTargetDate) cfgTargetDate.value = reserve.targetDate || '';
  if (cfgInit) cfgInit.value = formatInputDecimalBR(summary.initialBalance);
  if (cfgYield) cfgYield.value = reserve.yieldLabel;
  updateEmergencyConfigDatePreview();

  // 6. Histórico de Movimentações (Desta reserva vs Todas)
  const histTitleEl = document.getElementById('emergency-history-title');
  const histSubEl = document.getElementById('emergency-history-subtitle');
  const btnScopeSel = document.getElementById('btn-history-scope-selected');
  const btnScopeAll = document.getElementById('btn-history-scope-all');
  const listEl = document.getElementById('emergency-history-list');
  const emptyEl = document.getElementById('emergency-history-empty');
  const countEl = document.getElementById('emergency-history-count');

  const isAllScope = emergencyHistoryScope === 'all';
  if (btnScopeSel && btnScopeAll) {
    btnScopeSel.className = !isAllScope
      ? 'px-2.5 py-1 rounded-lg text-[11px] font-bold bg-white text-emerald-700 shadow-xs transition'
      : 'px-2.5 py-1 rounded-lg text-[11px] font-semibold text-slate-500 hover:text-slate-700 transition';
    btnScopeAll.className = isAllScope
      ? 'px-2.5 py-1 rounded-lg text-[11px] font-bold bg-white text-emerald-700 shadow-xs transition'
      : 'px-2.5 py-1 rounded-lg text-[11px] font-semibold text-slate-500 hover:text-slate-700 transition';
  }
  if (histTitleEl) {
    histTitleEl.textContent = isAllScope ? 'Histórico de Todas as Reservas' : `Histórico • ${reserve.name}`;
  }
  if (histSubEl) {
    histSubEl.textContent = isAllScope
      ? 'Todos os aportes e resgates registrados em todas as suas reservas'
      : `Aportes e resgates vinculados à reserva "${reserve.name}"`;
  }

  const displayedTxs = isAllScope ? overview.allTxs : summary.allTxs;
  if (countEl) countEl.textContent = `${displayedTxs.length} movimentação(ões)`;
  if (!listEl) return;

  if (displayedTxs.length === 0) {
    listEl.innerHTML = '';
    if (emptyEl) emptyEl.classList.remove('hidden');
    return;
  }

  if (emptyEl) emptyEl.classList.add('hidden');
  listEl.innerHTML = displayedTxs.map((tx) => {
    const isWithdrawal = tx.tipo === 'receita' || tx.emergencyAction === 'resgate';
    const statusInfo = getTransactionStatusInfo(tx);
    const mInfo = MONTHS_LIST.find((m) => m.id === tx.mes);
    const mShort = mInfo ? mInfo.short : tx.mes;
    const txRes = getReserveById(getTransactionReserveId(tx));
    const txResTheme = getReserveTheme(txRes?.color);
    const iconBg = isWithdrawal ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600';
    const iconCls = isWithdrawal ? 'fa-hand-holding-dollar' : 'fa-shield-halved';
    const valCls = isWithdrawal ? 'text-amber-700' : 'text-emerald-700';
    const sign = isWithdrawal ? '-' : '+';

    return `
      <div class="p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 hover:bg-slate-50/70 transition">
        <div class="flex items-start gap-3 min-w-0">
          <div class="w-9 h-9 rounded-xl ${iconBg} flex items-center justify-center shrink-0 text-sm">
            <i class="fa-solid ${iconCls}"></i>
          </div>
          <div class="min-w-0">
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="font-bold text-sm text-slate-900 truncate">${escapeHTML(tx.descricao)}</span>
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-md border ${txResTheme.badge}">
                ${escapeHTML(txRes?.icon || '🛡️')} ${escapeHTML(txRes?.name || 'Reserva')}
              </span>
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-md ${isWithdrawal ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}">
                ${isWithdrawal ? 'Resgate' : 'Aporte'}
              </span>
              <span class="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">${mShort}</span>
            </div>
            <div class="text-xs text-slate-500 mt-0.5 flex items-center gap-2 flex-wrap">
              <span>${formatDateBr(getTransactionDueDate(tx))}</span>
              <span>•</span>
              <span>${escapeHTML(tx.responsavel || 'Casa')}</span>
            </div>
          </div>
        </div>
        <div class="flex items-center justify-between sm:justify-end gap-2.5 pt-1 sm:pt-0">
          <button type="button" onclick="toggleTransactionStatus('${tx.id}')" class="px-2.5 py-1 rounded-lg border text-[11px] font-bold transition inline-flex items-center gap-1 ${statusInfo.badgeClass}" title="${statusInfo.nextAction}">
            <i class="${statusInfo.icon} text-[10px]"></i>
            <span>${statusInfo.label}</span>
          </button>
          <span class="text-sm sm:text-base font-extrabold font-display ${valCls} whitespace-nowrap">${sign}${formatBRL(tx.valor)}</span>
          <button type="button" onclick="confirmDeleteTransaction('${tx.id}')" class="w-8 h-8 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition flex items-center justify-center" title="Excluir movimentação">
            <i class="fa-solid fa-trash-can text-xs"></i>
          </button>
        </div>
      </div>
    `;
  }).join('');
}

window.updateEmergencyConfigDatePreview = function() {
  const previewEl = document.getElementById('emergency-cfg-date-preview');
  if (!previewEl) return;
  const targetDate = document.getElementById('emergency-cfg-target-date')?.value || '';
  if (!targetDate) {
    previewEl.classList.add('hidden');
    emergencyConfigCalculatedMonthly = 0;
    return;
  }

  const summary = getReserveSummary(selectedReserveId, currentMonth);
  const goalVal = parseDecimalBR(document.getElementById('emergency-cfg-goal')?.value) || summary.goalAmount;
  const initVal = parseDecimalBR(document.getElementById('emergency-cfg-initial')?.value);
  const netTxSaved = Math.max(0, summary.confirmedDeposits - summary.confirmedWithdrawals);
  const effectiveSaved = Math.max(0, (isNaN(initVal) || initVal < 0 ? 0 : initVal) + netTxSaved);
  const stats = calculateReserveDeadlineStats(goalVal, effectiveSaved, targetDate, summary.suggested);
  emergencyConfigCalculatedMonthly = stats.requiredMonthly;

  previewEl.classList.remove('hidden');
  if (stats.goalReached) {
    previewEl.innerHTML = `<p class="font-bold text-emerald-800">🎉 Você já alcançou o valor esperado!</p>`;
  } else if (stats.isOverdue) {
    previewEl.innerHTML = `<p class="font-semibold text-rose-700">⚠️ Data no passado (${stats.timeLeftLabel}). Faltam <strong>${formatBRL(stats.remainingAmount)}</strong>.</p>`;
  } else {
    previewEl.innerHTML = `
      <p><strong>${stats.timeLeftLabel}</strong> até ${stats.targetDateBr}. Para juntar os <strong>${formatBRL(stats.remainingAmount)}</strong> restantes, guarde aprox. <strong>${formatBRL(stats.requiredMonthly)}/mês</strong>.</p>
      <button type="button" onclick="applyEmergencyConfigCalculatedMonthly()" class="text-[11px] font-bold text-teal-800 hover:text-teal-950 underline">
        Usar ${formatBRL(stats.requiredMonthly)} como sugestão mensal
      </button>
    `;
  }
};

window.applyEmergencyConfigCalculatedMonthly = function() {
  if (emergencyConfigCalculatedMonthly > 0) {
    const el = document.getElementById('emergency-cfg-suggested');
    if (el) el.value = formatInputDecimalBR(emergencyConfigCalculatedMonthly);
    showToast(`Sugestão mensal ajustada para ${formatBRL(emergencyConfigCalculatedMonthly)} (clique em Salvar Alterações)`, 'info');
  }
};

window.setEmergencyQuickAmount = function(val) {
  const el = document.getElementById('emergency-valor');
  if (el) el.value = formatInputDecimalBR(val);
};

window.onEmergencyActionChange = function() {
  const selected = document.querySelector('input[name="emergency-action"]:checked')?.value || 'deposito';
  const reserve = getReserveById(selectedReserveId);
  const descEl = document.getElementById('emergency-desc');
  const hintEl = document.getElementById('emergency-action-hint');
  const btnEl = document.getElementById('emergency-submit-btn');
  const labelEl = document.getElementById('emergency-submit-label');

  const defaultDep = getDefaultReserveDescription(reserve, 'deposito');
  const defaultRes = getDefaultReserveDescription(reserve, 'resgate');

  if (selected === 'resgate') {
    if (descEl && (!descEl.value || descEl.value === defaultDep || descEl.value === 'Reserva de Emergência')) {
      descEl.value = defaultRes;
    }
    if (hintEl) {
      hintEl.textContent = `Retira de "${reserve.name}" e entra como receita no mês.`;
      hintEl.className = 'text-[11px] text-amber-700 mt-1.5';
    }
    if (btnEl) {
      btnEl.className = 'w-full sm:w-auto px-6 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-amber-600/20 active:scale-95 transition flex items-center justify-center gap-2';
    }
    if (labelEl) labelEl.textContent = 'Registrar Resgate';
  } else {
    if (descEl && (!descEl.value || descEl.value === defaultRes || descEl.value === 'Resgate Reserva de Emergência')) {
      descEl.value = defaultDep;
    }
    if (hintEl) {
      hintEl.textContent = `Sai do saldo do mês e entra em "${reserve.name}".`;
      hintEl.className = 'text-[11px] text-emerald-700 mt-1.5';
    }
    if (btnEl) {
      btnEl.className = 'w-full sm:w-auto px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-emerald-600/20 active:scale-95 transition flex items-center justify-center gap-2';
    }
    if (labelEl) labelEl.textContent = 'Guardar na Reserva';
  }
};

/**
 * Atalho 1-clique: guarda o valor sugerido na reserva selecionada (ou informada) no mês atual.
 * Se já existir um lançamento pendente desta reserva neste mês, confirma como pago em vez de duplicar.
 */
window.quickSaveEmergencySuggested = function(targetReserveId = null) {
  if (!dbState) return;
  const reserve = getReserveById(targetReserveId || selectedReserveId);
  const amount = Math.round((parseFloat(reserve.monthlySuggested) || EMERGENCY_DEFAULT_SUGGESTED) * 100) / 100;
  const todayStr = new Date().toISOString().split('T')[0];

  // Se já existir um aporte pendente desta reserva no mês atual, apenas efetiva
  const pendingTx = (dbState.transactions || []).find(
    (tx) =>
      tx.mes === currentMonth &&
      isEmergencyCategory(tx.categoria) &&
      getTransactionReserveId(tx) === reserve.id &&
      tx.tipo === 'despesa' &&
      tx.status !== 'pago' &&
      tx.status !== 'recebido'
  );
  if (pendingTx) {
    pendingTx.status = 'pago';
    pendingTx.paidAt = todayStr;
    pendingTx.reserveId = reserve.id;
    saveDatabase(currentUser);
    showToast(`${reserve.name} de ${formatBRL(pendingTx.valor)} confirmada! ${reserve.icon}`, 'success');
    return;
  }

  const today = new Date();
  const todayMonth = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
  const txDate = currentMonth === todayMonth ? todayStr : buildDateForMonth(currentMonth, 5);

  const newTx = {
    id: `tx_emg_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    tipo: 'despesa',
    status: 'pago',
    paidAt: txDate,
    valor: amount,
    mes: currentMonth,
    data: txDate,
    dataVencimento: txDate,
    descricao: getDefaultReserveDescription(reserve, 'deposito'),
    categoria: getEmergencyCategoryName(),
    formaPagamento: 'pix',
    responsavel: 'Casa',
    lancadoPor: currentUser,
    parcelasTotal: 1,
    parcelaAtual: 1,
    emergencyAction: 'deposito',
    reserveId: reserve.id
  };

  dbState.transactions.push(newTx);
  saveDatabase(currentUser);
  showToast(`${formatBRL(amount)} guardado em ${reserve.name}! ${reserve.icon}`, 'success');
};

window.handleEmergencyFormSubmit = function(e) {
  if (e && e.preventDefault) e.preventDefault();
  if (!dbState) return;

  const targetResId = document.getElementById('emergency-reserve-select')?.value || selectedReserveId;
  const reserve = getReserveById(targetResId);
  selectedReserveId = reserve.id;

  const action = document.querySelector('input[name="emergency-action"]:checked')?.value || 'deposito';
  const valor = parseDecimalBR(document.getElementById('emergency-valor')?.value);
  const desc = (document.getElementById('emergency-desc')?.value || '').trim() || getDefaultReserveDescription(reserve, action);
  const mes = document.getElementById('emergency-mes')?.value || currentMonth;
  const data = document.getElementById('emergency-data')?.value || buildDateForMonth(mes, 5);
  const responsavel = document.getElementById('emergency-resp')?.value || 'Casa';
  const statusRaw = document.getElementById('emergency-status')?.value || 'pago';

  if (isNaN(valor) || valor <= 0) {
    showToast('Informe um valor válido maior que zero!', 'error');
    return;
  }

  const isWithdrawal = action === 'resgate';
  const status = statusRaw === 'pago' ? (isWithdrawal ? 'recebido' : 'pago') : 'pendente';

  const newTx = {
    id: `tx_emg_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    tipo: isWithdrawal ? 'receita' : 'despesa',
    status,
    paidAt: status !== 'pendente' ? data : null,
    valor: Math.round(valor * 100) / 100,
    mes,
    data,
    dataVencimento: data,
    descricao: desc,
    categoria: getEmergencyCategoryName(),
    formaPagamento: 'pix',
    responsavel,
    lancadoPor: currentUser,
    parcelasTotal: 1,
    parcelaAtual: 1,
    emergencyAction: action,
    reserveId: reserve.id
  };

  dbState.transactions.push(newTx);
  saveDatabase(currentUser);

  // Restaura o valor sugerido da reserva no campo para facilitar o próximo aporte
  const valorEl = document.getElementById('emergency-valor');
  if (valorEl) valorEl.value = formatInputDecimalBR(reserve.monthlySuggested);

  showToast(
    isWithdrawal
      ? `Resgate de ${formatBRL(newTx.valor)} registrado em ${reserve.name}!`
      : `${formatBRL(newTx.valor)} guardado em ${reserve.name}! ${reserve.icon}`,
    'success'
  );
};

window.handleSaveEmergencyConfig = function(e) {
  if (e && e.preventDefault) e.preventDefault();
  if (!dbState) return;

  const reserve = getReserveById(selectedReserveId);
  if (!reserve) return;

  const name = (document.getElementById('emergency-cfg-name')?.value || '').trim();
  const suggested = parseDecimalBR(document.getElementById('emergency-cfg-suggested')?.value);
  const goal = parseDecimalBR(document.getElementById('emergency-cfg-goal')?.value);
  const targetDate = (document.getElementById('emergency-cfg-target-date')?.value || '').trim();
  const initial = parseDecimalBR(document.getElementById('emergency-cfg-initial')?.value);
  const yieldLabel = (document.getElementById('emergency-cfg-yield')?.value || '').trim() || 'Caixinha / CDB 100% CDI';

  if (!name) {
    showToast('Informe um nome para a reserva!', 'error');
    return;
  }
  if (isNaN(suggested) || suggested <= 0) {
    showToast('Informe um valor sugerido mensal válido!', 'error');
    return;
  }
  if (isNaN(goal) || goal <= 0) {
    showToast('Informe uma meta válida!', 'error');
    return;
  }

  reserve.name = name;
  reserve.monthlySuggested = Math.round(suggested * 100) / 100;
  reserve.goalAmount = Math.round(goal * 100) / 100;
  reserve.targetDate = /^\d{4}-\d{2}-\d{2}$/.test(targetDate) ? targetDate : '';
  reserve.initialBalance = (!isNaN(initial) && initial >= 0) ? Math.round(initial * 100) / 100 : 0;
  reserve.yieldLabel = yieldLabel;

  if (reserve.isPrimary) {
    syncLegacyEmergencyFundFromPrimary();
    const emgBill = (dbState.recurringBills || []).find((b) => b.id === 'rec_reserva_emergencia');
    if (emgBill) {
      emgBill.valor = reserve.monthlySuggested;
      emgBill.descricao = reserve.name;
    }
  }

  const valorEl = document.getElementById('emergency-valor');
  if (valorEl) valorEl.value = formatInputDecimalBR(reserve.monthlySuggested);
  const descEl = document.getElementById('emergency-desc');
  const action = document.querySelector('input[name="emergency-action"]:checked')?.value || 'deposito';
  if (descEl) descEl.value = getDefaultReserveDescription(reserve, action);

  saveDatabase(currentUser);
  showToast(`"${reserve.name}" atualizada com sucesso! ${reserve.icon}`, 'success');
};

window.applySixMonthsGoalSuggestion = function() {
  const summary = getReserveSummary(PRIMARY_RESERVE_ID, currentMonth);
  const sixMonths = Math.max(1000, Math.round(summary.essentialMonthly * 6 * 100) / 100);
  const goalEl = document.getElementById('emergency-cfg-goal');
  if (goalEl) goalEl.value = formatInputDecimalBR(sixMonths);
  updateEmergencyConfigDatePreview();
  showToast(`Sugestão de 6 meses de contas: ${formatBRL(sixMonths)} (clique em Salvar Alterações)`, 'info');
};

// ============================================================
// MODAL: CRIAR / EDITAR RESERVA & META
// ============================================================

function renderReserveModalPickers(selectedIcon, selectedColor) {
  const iconPicker = document.getElementById('reserve-modal-icon-picker');
  const colorPicker = document.getElementById('reserve-modal-color-picker');
  const headerIcon = document.getElementById('reserve-modal-header-icon');
  const iconInput = document.getElementById('reserve-modal-icon');
  const colorInput = document.getElementById('reserve-modal-color');

  if (iconInput) iconInput.value = selectedIcon;
  if (colorInput) colorInput.value = selectedColor;
  if (headerIcon) headerIcon.textContent = selectedIcon;

  if (iconPicker) {
    iconPicker.innerHTML = RESERVE_ICON_OPTIONS.map((ico) => {
      const active = ico === selectedIcon;
      return `
        <button type="button" onclick="selectReserveModalIcon('${ico}')" class="w-8 h-8 rounded-xl text-base flex items-center justify-center border transition ${active ? 'border-emerald-500 bg-emerald-50 ring-2 ring-emerald-500/25 scale-105' : 'border-slate-200 bg-slate-50 hover:bg-white'}">
          ${ico}
        </button>
      `;
    }).join('');
  }

  if (colorPicker) {
    colorPicker.innerHTML = Object.entries(RESERVE_THEMES).map(([key, cfg]) => {
      const active = key === selectedColor;
      return `
        <button type="button" onclick="selectReserveModalColor('${key}')" title="${cfg.label}" class="w-7 h-7 rounded-full ${cfg.dot} transition flex items-center justify-center ${active ? 'ring-2 ring-offset-2 ring-slate-800 scale-110' : 'opacity-75 hover:opacity-100'}">
          ${active ? '<i class="fa-solid fa-check text-white text-[10px]"></i>' : ''}
        </button>
      `;
    }).join('');
  }
}

window.selectReserveModalIcon = function(icon) {
  const color = document.getElementById('reserve-modal-color')?.value || 'indigo';
  renderReserveModalPickers(icon, color);
};

window.selectReserveModalColor = function(color) {
  const icon = document.getElementById('reserve-modal-icon')?.value || '🎯';
  renderReserveModalPickers(icon, color);
};

window.openReserveModal = function(reserveIdToEdit = null) {
  const modal = document.getElementById('modal-reserve');
  if (!modal) return;

  const titleEl = document.getElementById('reserve-modal-title');
  const submitLabel = document.getElementById('reserve-modal-submit-label');
  const deleteBtn = document.getElementById('reserve-modal-delete-btn');
  const idInput = document.getElementById('reserve-modal-id');
  const nameInput = document.getElementById('reserve-modal-name');
  const goalInput = document.getElementById('reserve-modal-goal');
  const dateInput = document.getElementById('reserve-modal-target-date');
  const initialInput = document.getElementById('reserve-modal-initial');
  const suggestedInput = document.getElementById('reserve-modal-suggested');
  const yieldInput = document.getElementById('reserve-modal-yield');

  if (reserveIdToEdit) {
    const res = getReserveById(reserveIdToEdit);
    if (!res) return;
    if (titleEl) titleEl.textContent = `Editar • ${res.name}`;
    if (submitLabel) submitLabel.textContent = 'Salvar Alterações';
    if (idInput) idInput.value = res.id;
    if (nameInput) nameInput.value = res.name;
    if (goalInput) goalInput.value = formatInputDecimalBR(res.goalAmount);
    if (dateInput) dateInput.value = res.targetDate || '';
    if (initialInput) initialInput.value = formatInputDecimalBR(res.initialBalance);
    if (suggestedInput) suggestedInput.value = formatInputDecimalBR(res.monthlySuggested);
    if (yieldInput) yieldInput.value = res.yieldLabel || 'Caixinha / CDB 100% CDI';
    if (deleteBtn) {
      if (res.isPrimary) deleteBtn.classList.add('hidden');
      else deleteBtn.classList.remove('hidden');
    }
    renderReserveModalPickers(res.icon || '🎯', res.color || 'emerald');
  } else {
    if (titleEl) titleEl.textContent = 'Nova Reserva / Meta';
    if (submitLabel) submitLabel.textContent = 'Criar Reserva';
    if (idInput) idInput.value = '';
    if (nameInput) nameInput.value = '';
    if (goalInput) goalInput.value = '';

    // Sugere uma data padrão 12 meses à frente para facilitar o preenchimento
    const nextYear = new Date();
    nextYear.setFullYear(nextYear.getFullYear() + 1);
    const defaultDate = `${nextYear.getFullYear()}-${String(nextYear.getMonth() + 1).padStart(2, '0')}-${String(nextYear.getDate()).padStart(2, '0')}`;
    if (dateInput) dateInput.value = defaultDate;

    if (initialInput) initialInput.value = '0,00';
    if (suggestedInput) suggestedInput.value = '200,00';
    if (yieldInput) yieldInput.value = 'Caixinha / CDB 100% CDI';
    if (deleteBtn) deleteBtn.classList.add('hidden');

    // Alterna cores automaticamente conforme quantidade já criada
    const colorKeys = Object.keys(RESERVE_THEMES);
    const nextColor = colorKeys[getReservesList().length % colorKeys.length] || 'indigo';
    renderReserveModalPickers('🎯', nextColor);
  }

  updateReserveModalPreview(false);
  modal.classList.remove('hidden');
  setTimeout(() => nameInput?.focus(), 60);
};

window.closeReserveModal = function() {
  const modal = document.getElementById('modal-reserve');
  if (modal) modal.classList.add('hidden');
};

window.updateReserveModalPreview = function(autoFillSuggested = false) {
  const boxEl = document.getElementById('reserve-modal-pace-box');
  if (!boxEl) return;

  const editId = document.getElementById('reserve-modal-id')?.value || '';
  const goalVal = parseDecimalBR(document.getElementById('reserve-modal-goal')?.value);
  const initialVal = parseDecimalBR(document.getElementById('reserve-modal-initial')?.value);
  const targetDate = (document.getElementById('reserve-modal-target-date')?.value || '').trim();

  if (isNaN(goalVal) || goalVal <= 0 || !targetDate) {
    boxEl.classList.add('hidden');
    reserveModalCalculatedMonthly = 0;
    return;
  }

  let extraSavedFromTxs = 0;
  if (editId) {
    const existingSummary = getReserveSummary(editId, currentMonth);
    extraSavedFromTxs = Math.max(0, existingSummary.confirmedDeposits - existingSummary.confirmedWithdrawals);
  }
  const effectiveSaved = Math.max(0, (isNaN(initialVal) || initialVal < 0 ? 0 : initialVal) + extraSavedFromTxs);
  const stats = calculateReserveDeadlineStats(goalVal, effectiveSaved, targetDate, 0);
  reserveModalCalculatedMonthly = stats.requiredMonthly;

  if (autoFillSuggested && stats.requiredMonthly > 0 && !editId) {
    const suggEl = document.getElementById('reserve-modal-suggested');
    if (suggEl) suggEl.value = formatInputDecimalBR(stats.requiredMonthly);
  }

  boxEl.classList.remove('hidden');
  if (stats.goalReached) {
    boxEl.innerHTML = `<p class="font-bold text-emerald-700">🎉 O valor inicial/guardado já atinge a meta de ${formatBRL(goalVal)}!</p>`;
  } else if (stats.isOverdue) {
    boxEl.innerHTML = `<p class="font-semibold text-rose-700">⚠️ A data escolhida já passou (${stats.timeLeftLabel}). Escolha uma data futura para calcular o aporte mensal.</p>`;
  } else {
    boxEl.innerHTML = `
      <div class="flex items-start justify-between gap-2">
        <div>
          <p class="font-bold text-indigo-950">📅 ${stats.timeLeftLabel} (até ${stats.targetDateBr})</p>
          <p class="text-[11px] text-indigo-800 mt-0.5">
            Faltam <strong>${formatBRL(stats.remainingAmount)}</strong> • Ritmo ideal: <strong class="text-indigo-950">${formatBRL(stats.requiredMonthly)}/mês</strong>
          </p>
        </div>
        <button type="button" onclick="applyReserveModalCalculatedMonthly()" class="px-2.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold shrink-0 transition">
          Usar ${formatBRL(stats.requiredMonthly)}
        </button>
      </div>
    `;
  }
};

window.applyReserveModalCalculatedMonthly = function() {
  if (reserveModalCalculatedMonthly > 0) {
    const suggEl = document.getElementById('reserve-modal-suggested');
    if (suggEl) suggEl.value = formatInputDecimalBR(reserveModalCalculatedMonthly);
  }
};

window.handleSaveReserveModal = function(e) {
  if (e && e.preventDefault) e.preventDefault();
  if (!dbState) return;

  const editId = (document.getElementById('reserve-modal-id')?.value || '').trim();
  const name = (document.getElementById('reserve-modal-name')?.value || '').trim();
  const goalVal = parseDecimalBR(document.getElementById('reserve-modal-goal')?.value);
  const targetDate = (document.getElementById('reserve-modal-target-date')?.value || '').trim();
  const initialVal = parseDecimalBR(document.getElementById('reserve-modal-initial')?.value);
  const suggestedVal = parseDecimalBR(document.getElementById('reserve-modal-suggested')?.value);
  const yieldLabel = (document.getElementById('reserve-modal-yield')?.value || '').trim() || 'Caixinha / CDB 100% CDI';
  const icon = document.getElementById('reserve-modal-icon')?.value || '🎯';
  const color = document.getElementById('reserve-modal-color')?.value || 'indigo';

  if (!name) {
    showToast('Digite um nome para a reserva!', 'error');
    return;
  }
  if (isNaN(goalVal) || goalVal <= 0) {
    showToast('Informe um valor esperado (meta) maior que zero!', 'error');
    return;
  }
  if (isNaN(suggestedVal) || suggestedVal <= 0) {
    showToast('Informe um aporte sugerido mensal válido!', 'error');
    return;
  }

  ensureEmergencyFundSetup();

  if (editId) {
    const existing = dbState.reserves.find((r) => r.id === editId);
    if (!existing) return;
    existing.name = name;
    existing.goalAmount = Math.round(goalVal * 100) / 100;
    existing.targetDate = /^\d{4}-\d{2}-\d{2}$/.test(targetDate) ? targetDate : '';
    existing.initialBalance = (!isNaN(initialVal) && initialVal >= 0) ? Math.round(initialVal * 100) / 100 : 0;
    existing.monthlySuggested = Math.round(suggestedVal * 100) / 100;
    existing.yieldLabel = yieldLabel;
    existing.icon = icon;
    existing.color = RESERVE_THEMES[color] ? color : existing.color;

    if (existing.isPrimary) {
      syncLegacyEmergencyFundFromPrimary();
      const emgBill = (dbState.recurringBills || []).find((b) => b.id === 'rec_reserva_emergencia');
      if (emgBill) {
        emgBill.valor = existing.monthlySuggested;
        emgBill.descricao = existing.name;
      }
    }

    selectedReserveId = existing.id;
    saveDatabase(currentUser);
    closeReserveModal();
    showToast(`Reserva "${existing.name}" atualizada! ${existing.icon}`, 'success');
    return;
  }

  // Criar nova reserva
  const newReserve = normalizeReserveRecord({
    id: `res_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    name,
    icon,
    color,
    goalAmount: Math.round(goalVal * 100) / 100,
    targetDate: /^\d{4}-\d{2}-\d{2}$/.test(targetDate) ? targetDate : '',
    monthlySuggested: Math.round(suggestedVal * 100) / 100,
    initialBalance: (!isNaN(initialVal) && initialVal >= 0) ? Math.round(initialVal * 100) / 100 : 0,
    yieldLabel,
    isPrimary: false,
    createdAt: new Date().toISOString()
  });

  dbState.reserves.push(newReserve);
  selectedReserveId = newReserve.id;

  const valorEl = document.getElementById('emergency-valor');
  const descEl = document.getElementById('emergency-desc');
  if (valorEl) valorEl.value = formatInputDecimalBR(newReserve.monthlySuggested);
  if (descEl) descEl.value = getDefaultReserveDescription(newReserve, 'deposito');

  saveDatabase(currentUser);
  closeReserveModal();
  showToast(`Nova reserva "${newReserve.name}" criada! ${newReserve.icon}`, 'success');
};

window.deleteReserve = function(reserveId) {
  if (!dbState || !Array.isArray(dbState.reserves)) return;
  const target = dbState.reserves.find((r) => r.id === reserveId);
  if (!target) return;
  if (target.isPrimary || target.id === PRIMARY_RESERVE_ID) {
    showToast('A reserva principal não pode ser excluída (você pode editá-la).', 'warning');
    return;
  }

  const linkedTxs = (dbState.transactions || []).filter(
    (tx) => isEmergencyCategory(tx.categoria) && tx.reserveId === target.id
  );
  const msg = linkedTxs.length > 0
    ? `Deseja excluir a reserva "${target.name}"?\n\nAs ${linkedTxs.length} movimentação(ões) já registradas nela serão mantidas e transferidas para a Reserva Principal para não alterar seu saldo mensal.`
    : `Deseja excluir a reserva "${target.name}"?`;

  if (!confirm(msg)) return;

  const primary = dbState.reserves.find((r) => r.isPrimary || r.id === PRIMARY_RESERVE_ID) || dbState.reserves[0];
  linkedTxs.forEach((tx) => {
    tx.reserveId = primary ? primary.id : PRIMARY_RESERVE_ID;
  });

  dbState.reserves = dbState.reserves.filter((r) => r.id !== target.id);
  selectedReserveId = primary ? primary.id : PRIMARY_RESERVE_ID;

  closeReserveModal();
  saveDatabase(currentUser);
  showToast(`Reserva "${target.name}" excluída.`, 'info');
};

window.deleteReserveFromModal = function() {
  const editId = document.getElementById('reserve-modal-id')?.value;
  if (editId) deleteReserve(editId);
};

/**
 * Abre o modal perguntando se deseja replicar alterações de uma conta fixa para todos os meses
 */
function openReplicateFixedModal(summaryHtml, monthId, onConfirmCallback) {
  const modal = document.getElementById('modal-replicate-fixed');
  const summaryEl = document.getElementById('replicate-fixed-summary');
  const onlyLabel = document.getElementById('replicate-btn-only-current-label');
  const fromLabel = document.getElementById('replicate-btn-from-current-label');

  const monthObj = MONTHS_LIST.find((m) => m.id === monthId);
  const shortLabel = monthObj ? monthObj.short : monthId;

  if (summaryEl) summaryEl.innerHTML = summaryHtml;
  if (onlyLabel) onlyLabel.textContent = `Aplicar apenas em ${shortLabel}`;
  if (fromLabel) fromLabel.textContent = `Aplicar de ${shortLabel} em diante`;

  pendingFixedReplicateAction = onConfirmCallback;
  if (modal) modal.classList.remove('hidden');
}

window.confirmReplicateFixedScope = function(scope) {
  const cb = pendingFixedReplicateAction;
  pendingFixedReplicateAction = null;
  const modal = document.getElementById('modal-replicate-fixed');
  if (modal) modal.classList.add('hidden');
  if (typeof cb === 'function') {
    cb(scope);
  }
};

window.cancelReplicateFixedModal = function() {
  pendingFixedReplicateAction = null;
  const modal = document.getElementById('modal-replicate-fixed');
  if (modal) modal.classList.add('hidden');
};


// ============================================================
// 2. INICIALIZAÇÃO & PERSISTÊNCIA LOCAL / FIRESTORE
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  initMonthsSelector();
  loadLocalDatabase();
  initFirebaseIntegration();
  checkSessionAuth();
  registerPWA();
  initGeminiAssistant();
});

/**
 * Inicializa a lista de meses no seletor do header e nos modais
 */
function initMonthsSelector() {
  const monthSelector = document.getElementById('month-selector');
  const txMonthSelect = document.getElementById('tx-mes');
  const cardStartMonth = document.getElementById('card-installments-start');
  const editInvMonth = document.getElementById('edit-invoice-month');
  const emergencyMonth = document.getElementById('emergency-mes');

  const selectors = [
    { el: monthSelector, defaultVal: currentMonth },
    { el: txMonthSelect, defaultVal: currentMonth },
    { el: cardStartMonth, defaultVal: currentMonth },
    { el: editInvMonth, defaultVal: currentMonth },
    { el: emergencyMonth, defaultVal: currentMonth }
  ];

  selectors.forEach(({ el, defaultVal }) => {
    if (!el) return;
    const prevVal = el.value;
    el.innerHTML = '';
    MONTHS_LIST.forEach((m) => {
      const opt = document.createElement('option');
      opt.value = m.id;
      opt.textContent = m.label;
      el.appendChild(opt);
    });
    if (el === monthSelector) {
      el.value = MONTHS_LIST.some((m) => m.id === currentMonth) ? currentMonth : (MONTHS_LIST[0]?.id || '');
    } else if (prevVal && MONTHS_LIST.some((m) => m.id === prevVal)) {
      el.value = prevVal;
    } else if (defaultVal && MONTHS_LIST.some((m) => m.id === defaultVal)) {
      el.value = defaultVal;
    }
  });

  // Atualiza badge do período na tabela de projeção de cartões
  const projPeriodEl = document.getElementById('projection-period-label');
  if (projPeriodEl && MONTHS_LIST.length > 0) {
    const first = MONTHS_LIST[0].label.replace(' / ', '/');
    const last = MONTHS_LIST[MONTHS_LIST.length - 1].label.replace(' / ', '/');
    projPeriodEl.textContent = `${first} até ${last}`;
  }
}

/**
 * Carrega os dados locais do localStorage (ou inicializa os padrões)
 */
function loadLocalDatabase() {
  try {
    const raw = localStorage.getItem(APP_STORAGE_KEY);
    if (raw) {
      dbState = JSON.parse(raw);
      // Se a versão for anterior a 2 (dados reais do casal), atualiza para os dados oficiais
      if (!dbState.version || dbState.version < 2) {
        dbState = JSON.parse(JSON.stringify(DEFAULT_DATABASE));
        saveLocalDatabase();
      } else {
        if (!dbState.budgets) dbState.budgets = DEFAULT_DATABASE.budgets;
        if (!dbState.cards) dbState.cards = DEFAULT_DATABASE.cards;
        if (!dbState.transactions) dbState.transactions = DEFAULT_DATABASE.transactions;
        if (!dbState.pin) dbState.pin = DEFAULT_DATABASE.pin;
        if (!dbState.recurringBills) dbState.recurringBills = JSON.parse(JSON.stringify(DEFAULT_RECURRING_BILLS));
      }
    } else {
      dbState = JSON.parse(JSON.stringify(DEFAULT_DATABASE));
      saveLocalDatabase();
    }

    // Garante inicialização da configuração de Saldo Livre Acumulativo (começando pelo mês operacional atual)
    if (dbState && !dbState.cumulativeConfig) {
      dbState.cumulativeConfig = {
        enabled: true,
        startMonth: getOperationalMonth()
      };
      saveLocalDatabase();
    }

    // Garante inicialização das contas recorrentes se ausente
    if (dbState && (!dbState.recurringBills || !Array.isArray(dbState.recurringBills) || dbState.recurringBills.length === 0)) {
      dbState.recurringBills = JSON.parse(JSON.stringify(DEFAULT_RECURRING_BILLS));
      saveLocalDatabase();
    }

    // Garante inicialização da Reserva de Emergência (valor sugerido R$ 100,00 sempre primeira)
    if (ensureEmergencyFundSetup()) {
      saveLocalDatabase();
    }

    // Garante inicialização das Categorias Dinâmicas editáveis
    if (ensureCategoriesSetup()) {
      saveLocalDatabase();
    }

    // Garante inicialização dos Tetos Mensais configuráveis
    if (ensureBudgetsSetup()) {
      saveLocalDatabase();
    }

    // Garante inicialização das Configurações do Dashboard
    if (ensureDashboardConfigSetup()) {
      saveLocalDatabase();
    }
    const dashCfgInit = getDashboardConfig();
    analyticsViewMode = dashCfgInit.overviewChartMode || 'categorias';
    analyticsChartType = dashCfgInit.defaultChartStyle || 'doughnut';
    analyticsFilterStatus = dashCfgInit.defaultStatusFilter || 'all';
    const analyticsStatusInitEl = document.getElementById('analytics-filter-status');
    if (analyticsStatusInitEl) analyticsStatusInitEl.value = analyticsFilterStatus;

    // Garante inicialização e sincronização dos Meses Dinâmicos
    if (ensureMonthsSetup()) {
      saveLocalDatabase();
    }
    initMonthsSelector();

    // Garante que todas as contas tenham status (padrão 'pendente' até confirmação explícita de pagamento)
    // E migra faturas de cartão da categoria 'Outros' para 'Cartão de Crédito'
    if (dbState && Array.isArray(dbState.transactions)) {
      let needsSave = false;
      const cardIds = new Set((dbState.cards || []).map((c) => c.id));
      dbState.transactions.forEach((tx) => {
        if (!tx.status) {
          // Meses anteriores a 2026-11 iniciam como pagos por histórico; do mês atual em diante iniciam como pendente
          tx.status = (tx.mes && tx.mes < '2026-11') ? 'pago' : 'pendente';
          needsSave = true;
        }
        if (tx.tipo === 'despesa') {
          const isCardBill = (tx.descricao && tx.descricao.toLowerCase().includes('fatura')) || 
                             cardIds.has(tx.formaPagamento) || 
                             (tx.formaPagamento && tx.formaPagamento.startsWith('c_'));
          if (isCardBill && (!tx.categoria || tx.categoria === 'Outros' || tx.categoria === 'Outros Gastos')) {
            tx.categoria = 'Cartão de Crédito';
            needsSave = true;
          }
        }
      });
      if (normalizeCardLinksInDatabase()) {
        needsSave = true;
      }
      if (needsSave) saveLocalDatabase();
    }
  } catch (err) {
    console.warn('Erro ao carregar banco local, restaurando padrão:', err);
    dbState = JSON.parse(JSON.stringify(DEFAULT_DATABASE));
    saveLocalDatabase();
  }
}

/**
 * Salva os dados no localStorage e dispara sincronização com o Firestore se configurado
 */
function saveDatabase(updatedBy = currentUser) {
  saveLocalDatabase();
  syncToFirestore(updatedBy);
  refreshAllUI();
}

function saveLocalDatabase() {
  try {
    localStorage.setItem(APP_STORAGE_KEY, JSON.stringify(dbState));
  } catch (err) {
    console.error('Falha ao salvar no localStorage:', err);
  }
}

/**
 * Configuração e inicialização em tempo real do Firebase Firestore
 */
function initFirebaseIntegration() {
  const configRaw = localStorage.getItem(FIREBASE_CONFIG_KEY);
  const pill = document.getElementById('firebase-connection-pill');
  const badge = document.getElementById('sync-status-badge');
  const badgeText = document.getElementById('sync-status-text');
  const jsonInput = document.getElementById('firebase-json-input');

  let firebaseConfig = null;
  if (configRaw) {
    try {
      firebaseConfig = JSON.parse(configRaw);
    } catch (e) {
      console.warn('Configuração salva no localStorage com erro:', e);
    }
  }

  // Se não houver configuração salva no navegador, usa a padrão do projeto
  if (!firebaseConfig && typeof DEFAULT_FIREBASE_CONFIG !== 'undefined' && DEFAULT_FIREBASE_CONFIG?.apiKey) {
    firebaseConfig = DEFAULT_FIREBASE_CONFIG;
  }

  if (firebaseConfig && jsonInput) {
    jsonInput.value = JSON.stringify(firebaseConfig, null, 2);
  }

  if (!firebaseConfig) {
    updateSyncBadgeUI('offline', 'Modo Local');
    if (pill) {
      pill.className = 'text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600';
      pill.textContent = 'Local (Offline)';
    }
    return;
  }

  try {
    // Inicializar Firebase se ainda não iniciado
    if (!firebase.apps.length) {
      firebase.initializeApp(firebaseConfig);
    }
    firestoreDb = firebase.firestore();

    updateSyncBadgeUI('syncing', 'Conectando...');
    if (pill) {
      pill.className = 'text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800';
      pill.textContent = 'Conectando ao Firestore...';
    }

    // Desinscrever listener antigo se existir
    if (firestoreUnsubscribe) {
      firestoreUnsubscribe();
    }

    // Escuta em tempo real (onSnapshot) na coleção financas_casal, documento workspace_victor_rafaela
    const docRef = firestoreDb.collection('financas_casal').doc('workspace_victor_rafaela');

    firestoreUnsubscribe = docRef.onSnapshot((doc) => {
      if (doc.exists) {
        const cloudData = doc.data();
        if (cloudData && cloudData.dbState) {
          // Se não estivermos no meio de um envio nosso, aplica o estado vindo da nuvem
          if (!isSyncingToCloud) {
            dbState = cloudData.dbState;
            ensureEmergencyFundSetup();
            ensureCategoriesSetup();
            ensureBudgetsSetup();
            ensureDashboardConfigSetup();
            ensureMonthsSetup();
            normalizeCardLinksInDatabase();
            saveLocalDatabase();
            refreshAllUI();
            showToast('Dados sincronizados da nuvem!', 'info');
          }
        }
      } else {
        // Primeira vez: envia o estado padrão para criar o documento
        docRef.set({
          dbState: dbState,
          updatedAt: new Date().toISOString(),
          updatedBy: currentUser
        });
      }

      updateSyncBadgeUI('online', 'Sincronizado');
      if (pill) {
        pill.className = 'text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800';
        pill.textContent = 'Conectado em Tempo Real';
      }
    }, (error) => {
      console.error('Erro no listener do Firestore:', error);
      updateSyncBadgeUI('offline', 'Erro Firestore');
      if (pill) {
        pill.className = 'text-xs font-semibold px-2.5 py-1 rounded-full bg-rose-100 text-rose-800';
        pill.textContent = 'Erro de Conexão';
      }
    });

  } catch (err) {
    console.error('Configuração do Firebase inválida:', err);
    updateSyncBadgeUI('offline', 'Modo Local');
  }
}

/**
 * Envia o estado atualizado para a nuvem
 */
async function syncToFirestore(byUser) {
  if (!firestoreDb) return;

  try {
    isSyncingToCloud = true;
    updateSyncBadgeUI('syncing', 'Salvando...');
    const docRef = firestoreDb.collection('financas_casal').doc('workspace_victor_rafaela');
    await docRef.set({
      dbState: dbState,
      updatedAt: new Date().toISOString(),
      updatedBy: byUser
    });
    setTimeout(() => {
      isSyncingToCloud = false;
      updateSyncBadgeUI('online', 'Sincronizado');
    }, 400);
  } catch (err) {
    console.error('Erro ao sincronizar com Firestore:', err);
    isSyncingToCloud = false;
    updateSyncBadgeUI('offline', 'Modo Local');
  }
}

function updateSyncBadgeUI(status, label) {
  const badge = document.getElementById('sync-status-badge');
  const badgeText = document.getElementById('sync-status-text');
  if (!badge || !badgeText) return;

  badgeText.textContent = label;

  if (status === 'online') {
    badge.className = 'inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-2 py-0.5 rounded-full border border-emerald-200 transition cursor-pointer';
    badge.innerHTML = `<span class="w-2 h-2 rounded-full bg-emerald-500 pulse-green"></span><span>${label}</span>`;
  } else if (status === 'syncing') {
    badge.className = 'inline-flex items-center gap-1.5 text-[11px] font-medium text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-200 transition cursor-pointer';
    badge.innerHTML = `<span class="w-2 h-2 rounded-full bg-indigo-500 animate-ping"></span><span>${label}</span>`;
  } else {
    badge.className = 'inline-flex items-center gap-1.5 text-[11px] font-medium text-amber-700 bg-amber-50 hover:bg-amber-100 px-2 py-0.5 rounded-full border border-amber-200 transition cursor-pointer';
    badge.innerHTML = `<span class="w-2 h-2 rounded-full bg-amber-500"></span><span>${label}</span>`;
  }
}


// ============================================================
// 3. TELA DE BLOQUEIO / PIN / AUTENTICAÇÃO DO CASAL
// ============================================================

function checkSessionAuth() {
  const isUnlocked = sessionStorage.getItem(SESSION_UNLOCKED_KEY) === 'true';
  const savedUser = sessionStorage.getItem(SESSION_USER_KEY);
  if (savedUser) currentUser = savedUser;

  if (isUnlocked) {
    unlockApp();
  } else {
    lockApp();
  }
}

function selectLoginUser(user) {
  currentUser = user;
  sessionStorage.setItem(SESSION_USER_KEY, user);

  const btnVictor = document.getElementById('user-btn-victor');
  const btnRafaela = document.getElementById('user-btn-rafaela');

  if (user === 'Victor') {
    btnVictor.className = 'user-select-btn p-3 rounded-2xl border-2 border-emerald-500 bg-emerald-500/20 text-white flex flex-col items-center justify-center transition-all duration-200 shadow-sm';
    btnRafaela.className = 'user-select-btn p-3 rounded-2xl border-2 border-slate-700 bg-slate-800 text-slate-300 hover:border-slate-600 flex flex-col items-center justify-center transition-all duration-200';
  } else {
    btnRafaela.className = 'user-select-btn p-3 rounded-2xl border-2 border-rose-500 bg-rose-500/20 text-white flex flex-col items-center justify-center transition-all duration-200 shadow-sm';
    btnVictor.className = 'user-select-btn p-3 rounded-2xl border-2 border-slate-700 bg-slate-800 text-slate-300 hover:border-slate-600 flex flex-col items-center justify-center transition-all duration-200';
  }
}

function keypadPress(digit) {
  if (enteredPin.length < 4) {
    enteredPin += digit;
    updatePinDots();
  }
  if (enteredPin.length === 4) {
    setTimeout(submitLogin, 120);
  }
}

function keypadBackspace() {
  if (enteredPin.length > 0) {
    enteredPin = enteredPin.slice(0, -1);
    updatePinDots();
  }
}

function keypadClear() {
  enteredPin = '';
  updatePinDots();
}

function updatePinDots() {
  for (let i = 0; i < 4; i++) {
    const dot = document.getElementById(`pindot-${i}`);
    if (dot) {
      if (i < enteredPin.length) {
        dot.className = 'pin-dot filled';
      } else {
        dot.className = 'pin-dot empty';
      }
    }
  }
}

function submitLogin() {
  const currentPin = dbState?.pin || '2026';
  const errorMsg = document.getElementById('login-error-msg');

  if (enteredPin === currentPin) {
    if (errorMsg) errorMsg.classList.add('hidden');
    sessionStorage.setItem(SESSION_UNLOCKED_KEY, 'true');
    sessionStorage.setItem(SESSION_USER_KEY, currentUser);
    unlockApp();
    showToast(`Bem-vindo(a), ${currentUser}!`, 'success');
  } else {
    if (errorMsg) errorMsg.classList.remove('hidden');
    // Shake effect
    enteredPin = '';
    updatePinDots();
  }
}

// Hardware Keyboard Listener for Lock Screen
document.addEventListener('keydown', (e) => {
  const lockScreen = document.getElementById('lock-screen');
  if (lockScreen && !lockScreen.classList.contains('hidden')) {
    if (e.key >= '0' && e.key <= '9') {
      keypadPress(e.key);
    } else if (e.key === 'Backspace') {
      keypadBackspace();
    } else if (e.key === 'Escape') {
      keypadClear();
    }
  }
});

function unlockApp() {
  document.getElementById('lock-screen').classList.add('hidden');
  document.getElementById('app-main').classList.remove('hidden');
  
  // Atualiza badge de usuário ativo no cabeçalho
  const userBadge = document.getElementById('current-user-badge');
  if (userBadge) {
    const emoji = currentUser === 'Victor' ? '🧔' : '👩';
    const color = currentUser === 'Victor' ? 'emerald' : 'rose';
    userBadge.className = `font-medium text-${color}-700 bg-${color}-50 px-2 py-0.5 rounded-md inline-flex items-center gap-1.5 cursor-pointer`;
    userBadge.innerHTML = `<span>${emoji}</span> ${currentUser}`;
    userBadge.onclick = switchActiveUserFast;
  }

  refreshAllUI();
  notifyUpcomingDueDatesOnce();
}

function lockApp() {
  sessionStorage.removeItem(SESSION_UNLOCKED_KEY);
  enteredPin = '';
  updatePinDots();
  const errorMsg = document.getElementById('login-error-msg');
  if (errorMsg) errorMsg.classList.add('hidden');

  document.getElementById('lock-screen').classList.remove('hidden');
  document.getElementById('app-main').classList.add('hidden');
}

function switchActiveUserFast() {
  currentUser = currentUser === 'Victor' ? 'Rafaela' : 'Victor';
  sessionStorage.setItem(SESSION_USER_KEY, currentUser);
  unlockApp();
  showToast(`Usuário alternado para: ${currentUser}`, 'info');
}


// ============================================================
// 4. NAVEGAÇÃO DE ABAS & MESES
// ============================================================

window.toggleHamburgerMenu = function(event) {
  if (event && event.stopPropagation) event.stopPropagation();
  closeNotificationBell();
  const menu = document.getElementById('header-hamburger-menu');
  if (!menu) return;
  menu.classList.toggle('hidden');
};

window.closeHamburgerMenu = function() {
  const menu = document.getElementById('header-hamburger-menu');
  if (menu) menu.classList.add('hidden');
};

window.toggleNotificationBell = function(event) {
  if (event && event.stopPropagation) event.stopPropagation();
  closeHamburgerMenu();
  const menu = document.getElementById('header-notifications-menu');
  if (!menu) return;
  const willOpen = menu.classList.contains('hidden');
  menu.classList.toggle('hidden');
  if (willOpen) {
    renderNotificationBell();
  }
};

window.closeNotificationBell = function() {
  const menu = document.getElementById('header-notifications-menu');
  if (menu) menu.classList.add('hidden');
};

document.addEventListener('click', (e) => {
  const menu = document.getElementById('header-hamburger-menu');
  if (menu && !menu.classList.contains('hidden')) {
    if (!menu.contains(e.target) && !e.target.closest('.hamburger-toggle-btn')) {
      menu.classList.add('hidden');
    }
  }
  const notifMenu = document.getElementById('header-notifications-menu');
  if (notifMenu && !notifMenu.classList.contains('hidden')) {
    if (!notifMenu.contains(e.target) && !e.target.closest('.notification-bell-btn')) {
      notifMenu.classList.add('hidden');
    }
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeHamburgerMenu();
    closeNotificationBell();
  }
});

function renderNotificationBell() {
  if (!dbState) return;
  ensureBudgetsSetup();

  const settings = getBudgetSettings();
  const monthTxs = getTransactionsForMonth(currentMonth);
  const allCardIds = new Set((dbState.cards || []).map((c) => c.id));
  const alerts = [];

  // 1. Alertas de Tetos de Gasto (somente quando "Alertas visuais e no sino" estiver ativo)
  if (settings.enableAlertsAndBell !== false) {
    const eligibleTxs = monthTxs.filter((tx) => isTxEligibleForBudgets(tx, settings, allCardIds));
    const globalAlertPct = parseInt(settings.alertThresholdPct, 10) || 80;
    const activeItems = getBudgetItems().filter((item) => item.active !== false && (parseFloat(item.limit) || 0) > 0);

    activeItems.forEach((item) => {
      const spent = Math.round(
        eligibleTxs
          .filter((tx) => txMatchesBudgetItem(tx, item))
          .reduce((acc, tx) => acc + (parseFloat(tx.valor) || 0), 0) * 100
      ) / 100;
      const limit = parseFloat(item.limit) || 0;
      if (limit <= 0) return;

      const pct = Math.round((spent / limit) * 100);
      const alertAt = (item.alertPct !== null && item.alertPct !== undefined && !isNaN(parseInt(item.alertPct, 10)))
        ? parseInt(item.alertPct, 10)
        : globalAlertPct;

      if (spent > limit || pct >= 100) {
        const diff = Math.max(0, spent - limit);
        alerts.push({
          severity: 'danger',
          title: `${item.name} excedeu o teto (${pct}%)`,
          detail: diff > 0
            ? `${formatBRL(spent)} de ${formatBRL(limit)} • Acima em ${formatBRL(diff)}`
            : `${formatBRL(spent)} de ${formatBRL(limit)} • Limite atingido`,
          action: `closeNotificationBell(); filterTransactionsByBudget('${escapeHTML(item.id)}')`
        });
      } else if (pct >= alertAt) {
        alerts.push({
          severity: 'warning',
          title: `${item.name} em atenção (${pct}%)`,
          detail: `${formatBRL(spent)} de ${formatBRL(limit)} • Restam ${formatBRL(Math.max(0, limit - spent))}`,
          action: `closeNotificationBell(); filterTransactionsByBudget('${escapeHTML(item.id)}')`
        });
      }
    });
  }

  // 2. Alertas de Vencimento: No Dia (Hoje), 2 Dias Antes (Amanhã / Em 2 dias) e Em Atraso
  const dueSummary = getUpcomingDueAlerts();

  dueSummary.overdue.forEach((item) => {
    const daysLate = Math.abs(item.daysUntil);
    alerts.push({
      severity: 'danger',
      priority: 0,
      title: `Vencida: ${item.descricao}`,
      detail: `${formatBRL(item.pendingAmount)} • Venceu há ${daysLate} dia${daysLate > 1 ? 's' : ''} (${formatDateBr(item.dueDateStr)})`,
      action: `closeNotificationBell(); openDueAlertInPayments('${escapeHTML(item.monthId)}')`
    });
  });

  dueSummary.dueToday.forEach((item) => {
    alerts.push({
      severity: 'danger',
      priority: 1,
      title: `Vence HOJE: ${item.descricao}`,
      detail: `${formatBRL(item.pendingAmount)} • Vencimento hoje (${formatDateBr(item.dueDateStr)})`,
      action: `closeNotificationBell(); openDueAlertInPayments('${escapeHTML(item.monthId)}')`
    });
  });

  dueSummary.dueSoon.forEach((item) => {
    const whenText = item.daysUntil === 1 ? 'Vence AMANHÃ' : `Vence em ${item.daysUntil} dias`;
    alerts.push({
      severity: 'warning',
      priority: 2,
      title: `${whenText}: ${item.descricao}`,
      detail: `${formatBRL(item.pendingAmount)} • Vencimento dia ${formatDateBr(item.dueDateStr)}`,
      action: `closeNotificationBell(); openDueAlertInPayments('${escapeHTML(item.monthId)}')`
    });
  });

  // Ordena alertas críticos (vencidas / vence hoje / teto excedido) primeiro
  alerts.sort((a, b) => {
    const pa = a.priority !== undefined ? a.priority : (a.severity === 'danger' ? 1 : 3);
    const pb = b.priority !== undefined ? b.priority : (b.severity === 'danger' ? 1 : 3);
    return pa - pb;
  });

  const hasDanger = alerts.some((a) => a.severity === 'danger');
  const count = alerts.length;

  // Atualiza badges do sino (mobile + desktop)
  document.querySelectorAll('.header-bell-badge').forEach((badge) => {
    if (count > 0) {
      badge.textContent = count > 9 ? '9+' : String(count);
      badge.className = `header-bell-badge absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-extrabold text-white flex items-center justify-center shadow-sm ${
        hasDanger ? 'bg-rose-600' : 'bg-amber-500'
      }`;
    } else {
      badge.className = 'header-bell-badge hidden';
    }
  });

  const listEl = document.getElementById('header-notifications-list');
  const subtitleEl = document.getElementById('header-notifications-subtitle');
  if (subtitleEl) {
    const mObj = MONTHS_LIST.find((m) => m.id === currentMonth);
    subtitleEl.textContent = `${mObj ? mObj.short : currentMonth} • ${
      settings.enableAlertsAndBell !== false ? `Alerta em ${settings.alertThresholdPct || 80}%` : 'Alertas de teto silenciados'
    }`;
  }
  if (!listEl) return;

  if (alerts.length === 0) {
    listEl.innerHTML = `
      <div class="p-5 text-center space-y-1.5">
        <div class="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto text-base">
          <i class="fa-solid fa-circle-check"></i>
        </div>
        <p class="text-xs font-bold text-slate-700">Tudo sob controle!</p>
        <p class="text-[11px] text-slate-400">
          ${settings.enableAlertsAndBell !== false
            ? 'Nenhum teto de gasto atingiu o alerta e nenhuma conta está em atraso.'
            : 'Os alertas de teto estão desativados nas configurações.'}
        </p>
      </div>
    `;
    return;
  }

  listEl.innerHTML = alerts.map((al) => {
    const isDanger = al.severity === 'danger';
    return `
      <button type="button" onclick="${al.action}" class="w-full p-3 text-left rounded-xl border transition flex items-start gap-2.5 ${
        isDanger
          ? 'bg-rose-50/70 hover:bg-rose-50 border-rose-200/80'
          : 'bg-amber-50/70 hover:bg-amber-50 border-amber-200/80'
      }">
        <span class="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 text-xs ${
          isDanger ? 'bg-rose-100 text-rose-600' : 'bg-amber-100 text-amber-600'
        }">
          <i class="fa-solid ${isDanger ? 'fa-triangle-exclamation' : 'fa-bell'}"></i>
        </span>
        <div class="min-w-0 flex-1">
          <p class="text-xs font-bold ${isDanger ? 'text-rose-900' : 'text-amber-900'} leading-snug">${escapeHTML(al.title)}</p>
          <p class="text-[11px] ${isDanger ? 'text-rose-700/90' : 'text-amber-800/85'} mt-0.5">${escapeHTML(al.detail)}</p>
        </div>
      </button>
    `;
  }).join('');
}

function switchTab(tabId) {
  currentTab = tabId;
  closeHamburgerMenu();
  closeNotificationBell();

  if (tabId !== 'transactions') {
    cameFromAnalytics = false;
    const backBtn = document.getElementById('btn-back-to-analytics');
    if (backBtn) backBtn.classList.add('hidden');
  }

  // Subpáginas que pertencem a Visão Geral mantêm "Visão Geral" destacada na barra principal
  const subTabsOfOverview = new Set(['dashboard', 'analytics', 'transactions', 'payments', 'thirdparty']);
  const activeNavKey = subTabsOfOverview.has(tabId) ? 'dashboard' : tabId;

  const tabs = ['emergency', 'dashboard', 'analytics', 'transactions', 'payments', 'cards', 'simulator', 'thirdparty', 'settings'];
  tabs.forEach((t) => {
    const sec = document.getElementById(`tab-${t}`);
    if (sec) {
      if (t === tabId) {
        sec.classList.remove('hidden');
      } else {
        sec.classList.add('hidden');
      }
    }

    // Desktop Nav Buttons (Visão Geral | Reserva | Cartões)
    const dBtn = document.getElementById(`nav-desktop-${t}`);
    if (dBtn) {
      if (t === activeNavKey) {
        dBtn.className = 'desktop-nav-btn active w-full px-4 py-2 text-xs xl:text-sm font-semibold rounded-xl text-emerald-700 bg-emerald-100/90 border border-emerald-200 transition flex items-center justify-center gap-2';
      } else if (t === 'emergency') {
        dBtn.className = 'desktop-nav-btn w-full px-4 py-2 text-xs xl:text-sm font-semibold rounded-xl text-emerald-700 bg-emerald-50/70 border border-emerald-200/70 hover:bg-emerald-100 transition flex items-center justify-center gap-2';
      } else {
        dBtn.className = 'desktop-nav-btn w-full px-4 py-2 text-xs xl:text-sm font-medium rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition flex items-center justify-center gap-2';
      }
    }

    // Mobile Nav Buttons (Visão Geral | Reserva | Cartões)
    const mBtn = document.getElementById(`nav-mobile-${t}`);
    if (mBtn) {
      if (t === activeNavKey) {
        mBtn.className = 'mobile-nav-btn active flex flex-col items-center justify-center text-emerald-600 font-bold relative px-1';
      } else {
        mBtn.className = 'mobile-nav-btn flex flex-col items-center justify-center text-slate-500 hover:text-slate-800 relative px-1';
      }
    }
  });

  // Re-render específicos
  if (tabId === 'emergency') {
    renderEmergencyTab();
  } else if (tabId === 'dashboard') {
    renderDashboardTab();
  } else if (tabId === 'analytics') {
    renderAnalyticsTab();
  } else if (tabId === 'transactions') {
    renderTransactionsTab();
  } else if (tabId === 'payments') {
    renderPaymentsTab();
  } else if (tabId === 'cards') {
    renderCardsTab();
  } else if (tabId === 'simulator') {
    renderSimulatorTab();
  } else if (tabId === 'thirdparty') {
    renderThirdPartyTab();
  } else if (tabId === 'settings') {
    renderSettingsCategoriesPreview();
    renderSettingsMonthsManager();
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function onMonthChange(newMonth) {
  currentMonth = newMonth;
  refreshAllUI();
}

function navigateMonth(direction) {
  const currentIndex = MONTHS_LIST.findIndex((m) => m.id === currentMonth);
  if (currentIndex === -1) return;

  const nextIndex = currentIndex + direction;
  if (nextIndex >= 0 && nextIndex < MONTHS_LIST.length) {
    currentMonth = MONTHS_LIST[nextIndex].id;
    const selector = document.getElementById('month-selector');
    if (selector) selector.value = currentMonth;
    refreshAllUI();
  } else {
    const firstShort = MONTHS_LIST[0]?.short || '';
    const lastShort = MONTHS_LIST[MONTHS_LIST.length - 1]?.short || '';
    showToast(`Limite atual: ${firstShort} a ${lastShort}. Adicione mais meses em Ajustes!`, 'info');
  }
}

function refreshAllUI() {
  ensureCategoriesSetup();
  ensureBudgetsSetup();
  ensureDashboardConfigSetup();
  ensureMonthsSetup();
  initMonthsSelector();
  updateCategoryDropdowns();
  updatePaymentMethodDropdowns();
  renderEmergencyTab();
  renderDashboardTab();
  renderAnalyticsTab();
  renderTransactionsTab();
  renderPaymentsTab();
  renderCardsTab();
  renderSimulatorTab();
  renderThirdPartyTab();
  renderSettingsMonthsManager();
  renderNotificationBell();
  refreshAIChatContext();
  if (typeof recomputeBankAuditIfOpen === 'function') {
    recomputeBankAuditIfOpen();
  }
}


// ============================================================
// 5. ATUALIZAÇÃO DINÂMICA DE FORMAS DE PAGAMENTO
// ============================================================

function updatePaymentMethodDropdowns() {
  const txPaymentSelect = document.getElementById('tx-formapagamento');
  const filterPaymentSelect = document.getElementById('filter-payment');

  if (!txPaymentSelect) return;

  const activeCards = (dbState?.cards || []).filter((c) => c.status === 'ativo');

  // Modal Novo Lançamento
  let txHtml = `
    <option value="pix">⚡ Pix</option>
    <option value="dinheiro">💵 Dinheiro / Débito</option>
  `;
  activeCards.forEach((c) => {
    txHtml += `<option value="${c.id}">💳 ${c.nome} (${c.titular})</option>`;
  });
  txPaymentSelect.innerHTML = txHtml;

  // Filtro Extrato
  if (filterPaymentSelect) {
    const currentFilterVal = filterPaymentSelect.value;
    let filterHtml = `
      <option value="all">Todas as Formas</option>
      <option value="pix">⚡ Pix</option>
      <option value="dinheiro">💵 Dinheiro / Débito</option>
    `;
    activeCards.forEach((c) => {
      filterHtml += `<option value="${c.id}">💳 ${c.nome} (${c.titular})</option>`;
    });
    filterPaymentSelect.innerHTML = filterHtml;
    filterPaymentSelect.value = currentFilterVal;
  }
}


// ============================================================
// 5.5 GESTÃO DE STATUS DE CONTAS & ALERTAS DE VENCIMENTO
//     (Em Atraso, No Dia / Hoje, 2 Dias Antes)
// ============================================================

const DUE_ALERT_LEAD_DAYS = 2; // Dispara alerta a partir de 2 dias antes do vencimento e no dia
let dueAlertNotifiedSessionKey = null;

/**
 * Retorna a data local de hoje no formato YYYY-MM-DD (evita virada antecipada por UTC-3)
 */
function getLocalTodayDateStr() {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

/**
 * Calcula quantos dias corridos faltam entre hoje (local) e uma data YYYY-MM-DD:
 * < 0: vencida | 0: vence hoje | 1: vence amanhã | 2: vence em 2 dias
 */
function getDaysUntilDueDate(dueDateStr) {
  if (!dueDateStr || typeof dueDateStr !== 'string') return 999;
  const parts = dueDateStr.slice(0, 10).split('-').map((n) => parseInt(n, 10));
  if (parts.length !== 3 || parts.some((n) => isNaN(n))) return 999;
  const now = new Date();
  const todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const dueUtc = Date.UTC(parts[0], parts[1] - 1, parts[2]);
  return Math.round((dueUtc - todayUtc) / 86400000);
}

/**
 * Coleta todas as contas e faturas de cartão pendentes com alerta de vencimento:
 * - Em atraso (daysUntil < 0) no mês real atual ou mês selecionado
 * - Vencendo HOJE (daysUntil === 0)
 * - Vencendo em 1 ou 2 dias (1 <= daysUntil <= DUE_ALERT_LEAD_DAYS)
 * Verifica também a virada de mês (ex: hoje dia 30/31 e conta vence dia 1/2 do mês seguinte).
 */
function getUpcomingDueAlerts() {
  const result = { overdue: [], dueToday: [], dueSoon: [], totalCount: 0, totalAmount: 0 };
  if (!dbState) return result;

  const now = new Date();
  const realMonthId = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const nextMonthDate = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  const nextMonthId = `${nextMonthDate.getFullYear()}-${String(nextMonthDate.getMonth() + 1).padStart(2, '0')}`;

  const monthsToCheck = new Set([realMonthId]);
  if (now.getDate() >= 27) {
    monthsToCheck.add(nextMonthId);
  }
  if (currentMonth) {
    monthsToCheck.add(currentMonth);
  }

  const seen = new Set();

  monthsToCheck.forEach((mId) => {
    const { items } = getMonthPaymentItems(mId);
    items.forEach((item) => {
      if (item.isPaid || (item.pendingAmount || 0) <= 0) return;
      if (!item.dueDateStr) return;

      const key = `${mId}:${item.id}`;
      if (seen.has(key)) return;
      seen.add(key);

      const daysUntil = getDaysUntilDueDate(item.dueDateStr);
      const entry = {
        ...item,
        monthId: mId,
        daysUntil
      };

      if (daysUntil < 0) {
        // Mostra atrasadas do mês real atual ou do mês que o usuário está visualizando
        if (mId === realMonthId || mId === currentMonth) {
          result.overdue.push(entry);
        }
      } else if (daysUntil === 0) {
        result.dueToday.push(entry);
      } else if (daysUntil >= 1 && daysUntil <= DUE_ALERT_LEAD_DAYS) {
        result.dueSoon.push(entry);
      }
    });
  });

  const byDateAndVal = (a, b) => (a.daysUntil - b.daysUntil) || (b.pendingAmount - a.pendingAmount);
  result.overdue.sort(byDateAndVal);
  result.dueToday.sort(byDateAndVal);
  result.dueSoon.sort(byDateAndVal);

  const all = [...result.overdue, ...result.dueToday, ...result.dueSoon];
  result.totalCount = all.length;
  result.totalAmount = Math.round(all.reduce((acc, it) => acc + (parseFloat(it.pendingAmount) || 0), 0) * 100) / 100;
  return result;
}

window.openDueAlertInPayments = function(monthId) {
  if (monthId && monthId !== currentMonth) {
    const hasMonth = MONTHS_LIST.some((m) => m.id === monthId);
    if (hasMonth) {
      currentMonth = monthId;
      const sel = document.getElementById('month-selector');
      if (sel) sel.value = monthId;
      refreshAllUI();
    }
  }
  currentPaymentsFilter = 'pending';
  switchTab('payments');
  renderPaymentsTab();
  const tabEl = document.getElementById('tab-payments');
  if (tabEl) tabEl.scrollIntoView({ behavior: 'smooth' });
};

window.openConfirmBillPaymentModalFromAlert = function(monthId, billId) {
  if (monthId && monthId !== currentMonth && MONTHS_LIST.some((m) => m.id === monthId)) {
    currentMonth = monthId;
    const sel = document.getElementById('month-selector');
    if (sel) sel.value = monthId;
    refreshAllUI();
  }
  if (typeof openConfirmBillPaymentModal === 'function') {
    openConfirmBillPaymentModal(billId);
  }
};

window.requestBrowserDueNotifications = function() {
  if (typeof Notification === 'undefined') {
    showToast('Este navegador não suporta notificações do sistema.', 'warning');
    return;
  }
  Notification.requestPermission().then((perm) => {
    if (perm === 'granted') {
      showToast('Notificações de vencimento ativadas neste dispositivo! 🔔', 'success');
      dueAlertNotifiedSessionKey = null;
      notifyUpcomingDueDatesOnce();
      renderDueDateAlertsBanner();
    } else {
      showToast('Permissão de notificação não concedida. Os alertas continuam visíveis no painel e no sino.', 'info');
    }
  });
};

function notifyUpcomingDueDatesOnce() {
  if (!dbState) return;
  const todayStr = getLocalTodayDateStr();
  if (dueAlertNotifiedSessionKey === todayStr) return;

  const summary = getUpcomingDueAlerts();
  const urgentCount = summary.dueToday.length + summary.dueSoon.length + summary.overdue.length;
  if (urgentCount === 0) return;

  dueAlertNotifiedSessionKey = todayStr;

  const parts = [];
  if (summary.dueToday.length > 0) parts.push(`${summary.dueToday.length} vence(m) HOJE`);
  if (summary.dueSoon.length > 0) parts.push(`${summary.dueSoon.length} em até 2 dias`);
  if (summary.overdue.length > 0) parts.push(`${summary.overdue.length} em atraso`);
  const summaryText = `🔔 Vencimentos: ${parts.join(' • ')} (${formatBRL(summary.totalAmount)}).`;

  setTimeout(() => {
    showToast(summaryText, summary.dueToday.length > 0 || summary.overdue.length > 0 ? 'warning' : 'info');
  }, 550);

  // Notificação nativa do navegador/PWA se o usuário já autorizou (1 vez por dia)
  if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
    const storageKey = `financas_due_push_${todayStr}`;
    if (!localStorage.getItem(storageKey)) {
      try {
        new Notification('Finanças Casal — Alerta de Vencimento', {
          body: summaryText.replace('🔔 ', ''),
          icon: './icons/icon-192.png'
        });
        localStorage.setItem(storageKey, '1');
      } catch (_) {}
    }
  }
}

function renderDueDateAlertsBanner() {
  const container = document.getElementById('dashboard-due-alerts-banner');
  if (!container) return;

  const summary = getUpcomingDueAlerts();
  if (summary.totalCount === 0) {
    container.classList.add('hidden');
    container.innerHTML = '';
    return;
  }

  const hasCritical = summary.overdue.length > 0 || summary.dueToday.length > 0;
  const allItems = [...summary.overdue, ...summary.dueToday, ...summary.dueSoon];
  const visibleItems = allItems.slice(0, 6);
  const hiddenCount = Math.max(0, allItems.length - visibleItems.length);

  const pillsHtml = [
    summary.overdue.length > 0
      ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-600 text-white">${summary.overdue.length} em atraso</span>`
      : '',
    summary.dueToday.length > 0
      ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-orange-600 text-white animate-pulse">${summary.dueToday.length} vence(m) hoje</span>`
      : '',
    summary.dueSoon.length > 0
      ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-500 text-white">${summary.dueSoon.length} em até 2 dias</span>`
      : ''
  ].filter(Boolean).join('');

  const canRequestBrowserNotif = typeof Notification !== 'undefined' && Notification.permission === 'default';

  const rowsHtml = visibleItems.map((item) => {
    let badgeHtml = '';
    let rowBorder = 'border-amber-200/80 bg-white/90';
    if (item.daysUntil < 0) {
      const d = Math.abs(item.daysUntil);
      badgeHtml = `<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-100 text-rose-700">Venceu há ${d}d</span>`;
      rowBorder = 'border-rose-200/90 bg-white';
    } else if (item.daysUntil === 0) {
      badgeHtml = `<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-orange-100 text-orange-800 animate-pulse">🔔 Vence HOJE</span>`;
      rowBorder = 'border-orange-300/90 bg-white';
    } else if (item.daysUntil === 1) {
      badgeHtml = `<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-100 text-amber-800">⏰ Vence amanhã</span>`;
    } else {
      badgeHtml = `<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-100 text-amber-800">⏰ Em ${item.daysUntil} dias</span>`;
    }

    return `
      <div class="flex items-center justify-between gap-2.5 px-3 py-2 rounded-xl border ${rowBorder}">
        <div class="flex items-center gap-2 min-w-0 flex-1">
          ${badgeHtml}
          <div class="min-w-0">
            <p class="text-xs font-bold text-slate-900 truncate">${escapeHTML(item.descricao)}</p>
            <p class="text-[10px] text-slate-500">Vencimento: ${formatDateBr(item.dueDateStr)} • ${escapeHTML(item.responsavel || 'Casa')}</p>
          </div>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <span class="text-xs font-extrabold text-slate-900">${formatBRL(item.pendingAmount)}</span>
          <button type="button" onclick="openConfirmBillPaymentModalFromAlert('${escapeHTML(item.monthId)}', '${escapeHTML(item.id)}')" class="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] transition active:scale-95">
            Pagar
          </button>
        </div>
      </div>
    `;
  }).join('');

  container.classList.remove('hidden');
  container.innerHTML = `
    <div class="rounded-2xl p-4 sm:p-5 border shadow-sm space-y-3 ${
      hasCritical
        ? 'bg-gradient-to-r from-rose-50 via-orange-50/70 to-amber-50/60 border-orange-300/90'
        : 'bg-gradient-to-r from-amber-50 via-yellow-50/60 to-white border-amber-300/90'
    }">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div class="flex items-start gap-3">
          <div class="w-10 h-10 rounded-xl ${hasCritical ? 'bg-orange-500' : 'bg-amber-500'} text-white flex items-center justify-center text-base shrink-0 shadow-sm">
            <i class="fa-solid fa-bell"></i>
          </div>
          <div>
            <div class="flex items-center gap-2 flex-wrap">
              <h3 class="text-sm sm:text-base font-extrabold text-slate-900 font-display">Alertas de Vencimento</h3>
              ${pillsHtml}
            </div>
            <p class="text-xs text-slate-600 mt-0.5">
              Avisos automáticos <strong>2 dias antes</strong> e <strong>no dia do vencimento</strong> • Total pendente: <strong class="text-slate-900">${formatBRL(summary.totalAmount)}</strong>
            </p>
          </div>
        </div>
        <div class="flex items-center gap-2 flex-wrap shrink-0">
          ${canRequestBrowserNotif ? `
            <button type="button" onclick="requestBrowserDueNotifications()" class="px-3 py-1.5 rounded-xl bg-white hover:bg-amber-50 text-amber-800 border border-amber-300 font-bold text-xs transition active:scale-95 flex items-center gap-1.5">
              <i class="fa-regular fa-bell"></i>
              <span>Ativar aviso no celular/PC</span>
            </button>
          ` : ''}
          <button type="button" onclick="openDueAlertInPayments('${escapeHTML(allItems[0].monthId)}')" class="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition active:scale-95 flex items-center gap-1.5">
            <i class="fa-solid fa-calendar-check text-[11px]"></i>
            <span>Ver Contas</span>
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
        ${rowsHtml}
      </div>
      ${hiddenCount > 0 ? `
        <p class="text-[11px] font-semibold text-amber-900/80 text-right">
          + ${hiddenCount} outra(s) conta(s) com alerta em Contas &amp; Pagamentos
        </p>
      ` : ''}
    </div>
  `;
}

/**
 * Retorna status e estilo para exibição de uma conta/transação:
 * - 'pago': confirmada como paga ou recebida
 * - 'atrasado': pendente e a data é anterior ao dia de hoje
 * - 'hoje': pendente e vence no dia de hoje (alerta urgente)
 * - 'proximo': pendente e vence em 1 ou 2 dias (alerta 2 dias antes)
 * - 'pendente': pendente com vencimento mais distante
 */
function getTransactionStatusInfo(tx) {
  const isReceita = tx.tipo === 'receita' || (tx.tipo === 'terceiros' && (tx.terceiroModo === 'somar_receita' || tx.terceiroModo === 'abater_cartao'));
  const isPago = tx.status === 'pago' || tx.status === 'recebido';

  if (isPago) {
    return {
      statusKey: 'pago',
      label: isReceita ? 'Recebido' : 'Pago',
      badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200/80 hover:bg-emerald-100',
      icon: 'fa-solid fa-circle-check text-emerald-600',
      nextAction: 'Marcar como Pendente'
    };
  }

  // Verifica vencimento baseado na data local de hoje (em atraso, hoje, 1-2 dias antes)
  const txDate = getTransactionDueDate(tx);
  const daysUntil = getDaysUntilDueDate(txDate);

  if (daysUntil < 0) {
    return {
      statusKey: 'atrasado',
      daysUntil,
      label: 'Em atraso',
      badgeClass: 'bg-rose-50 text-rose-700 border-rose-200/80 hover:bg-rose-100 animate-pulse',
      icon: 'fa-solid fa-triangle-exclamation text-rose-600',
      nextAction: isReceita ? 'Confirmar Recebimento' : 'Confirmar Pagamento'
    };
  }

  if (daysUntil === 0) {
    return {
      statusKey: 'hoje',
      daysUntil: 0,
      label: 'Vence hoje',
      badgeClass: 'bg-orange-50 text-orange-700 border-orange-300/90 hover:bg-orange-100 animate-pulse',
      icon: 'fa-solid fa-bell text-orange-600',
      nextAction: isReceita ? 'Confirmar Recebimento' : 'Confirmar Pagamento'
    };
  }

  if (daysUntil >= 1 && daysUntil <= DUE_ALERT_LEAD_DAYS) {
    return {
      statusKey: 'proximo',
      daysUntil,
      label: daysUntil === 1 ? 'Vence amanhã' : `Vence em ${daysUntil} dias`,
      badgeClass: 'bg-amber-50 text-amber-800 border-amber-300/80 hover:bg-amber-100',
      icon: 'fa-solid fa-bell text-amber-600',
      nextAction: isReceita ? 'Confirmar Recebimento' : 'Confirmar Pagamento'
    };
  }

  return {
    statusKey: 'pendente',
    daysUntil,
    label: isReceita ? 'A receber' : 'Pendente',
    badgeClass: 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200',
    icon: 'fa-solid fa-clock text-slate-400',
    nextAction: isReceita ? 'Confirmar Recebimento' : 'Confirmar Pagamento'
  };
}

/**
 * Alterna rapidamente o status da conta entre Pendente e Paga/Recebida com 1 clique
 */
function toggleTransactionStatus(txId) {
  if (!dbState || !dbState.transactions) return;
  const tx = dbState.transactions.find((t) => t.id === txId);
  if (!tx) return;

  const isCurrentlyPaid = tx.status === 'pago' || tx.status === 'recebido';
  const todayStr = new Date().toISOString().split('T')[0];

  if (isCurrentlyPaid) {
    tx.status = 'pendente';
    delete tx.paidAt;
    showToast(`"${tx.descricao}" alterado para Pendente ⏳`, 'info');
  } else {
    tx.status = 'pago';
    tx.paidAt = todayStr;
    const actionLabel = tx.tipo === 'receita' ? 'recebimento confirmado' : 'pagamento confirmado';
    showToast(`"${tx.descricao}": ${actionLabel}! ✅`, 'success');
  }

  saveDatabase(currentUser);
}

/**
 * Filtra a aba de lançamentos diretamente por um determinado status
 */
function filterTransactionsByStatus(statusKey) {
  activeBudgetRoleFilter = null;
  switchTab('transactions');
  const searchInput = document.getElementById('filter-search');
  const typeSelect = document.getElementById('filter-type');
  const catSelect = document.getElementById('filter-category');
  const paySelect = document.getElementById('filter-payment');
  const statusSelect = document.getElementById('filter-status');

  if (searchInput) searchInput.value = '';
  if (typeSelect) typeSelect.value = 'all';
  if (catSelect) catSelect.value = 'all';
  if (paySelect) paySelect.value = 'all';
  if (statusSelect) statusSelect.value = statusKey || 'all';

  renderTransactionsTab();
  showToast(`Filtrando extrato por: ${statusKey}`, 'info');

  const tabEl = document.getElementById('tab-transactions');
  if (tabEl) tabEl.scrollIntoView({ behavior: 'smooth' });
}


// ============================================================
// 6. ABA 1: VISÃO MENSAL (DASHBOARD)
// ============================================================

function renderDashboardTab() {
  if (!dbState) return;

  const cum = getCumulativeFinancialState(currentMonth);
  const {
    monthTxs,
    activeCardIds,
    terceirosReceita,
    receitaPropria,
    receitaEfetiva,
    contasFixasVariaveis,
    terceirosAbateCartao,
    cartoesAtivosMes,
    despesasTotal,
    saldoProprio,
    saldoAcumuladoAnterior,
    usadoDaReserva,
    saldoMesFinal,
    saldoAcumuladoFinal
  } = cum;

  // Receita exibida no KPI: inclui a reserva acumulada APENAS quando o gasto superou a receita própria
  const receitaLiquidaReal = receitaEfetiva;
  const saldoLivre = saldoMesFinal;

  // 0. Alertas de Vencimento (2 dias antes, no dia e em atraso) + Lembrete de Fim de Ano
  renderDueDateAlertsBanner();
  renderYearEndReminderBanner();

  // 0.1 Banner Prioritário #1: Reserva de Emergência & Múltiplas Reservas (Pague-se Primeiro)
  const emgSummary = getEmergencyFundSummary(currentMonth);
  const emgOverview = emgSummary.overview || getAllReservesOverview(currentMonth);
  const dashEmgTotal = document.getElementById('dash-emergency-total');
  const dashEmgBadge = document.getElementById('dash-emergency-month-badge');
  const dashEmgSummaryEl = document.getElementById('dash-emergency-summary');
  const dashEmgBtnLabel = document.getElementById('dash-btn-emergency-quick-label');
  const dashReservesPillsEl = document.getElementById('dash-reserves-pills');
  const dashMonthObj = MONTHS_LIST.find((m) => m.id === currentMonth);
  const dashMonthShort = dashMonthObj ? dashMonthObj.short : currentMonth;

  if (dashEmgTotal) dashEmgTotal.textContent = formatBRL(emgOverview.totalSavedAll);
  if (dashEmgBadge) {
    if (emgOverview.totalMonthConfirmedAll > 0) {
      dashEmgBadge.textContent = `✅ Guardado em ${dashMonthShort}: ${formatBRL(emgOverview.totalMonthConfirmedAll)}`;
      dashEmgBadge.className = 'text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300';
    } else {
      dashEmgBadge.textContent = `⏳ Sugerido ${dashMonthShort}: ${formatBRL(emgSummary.suggested)}`;
      dashEmgBadge.className = 'text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200';
    }
  }
  if (dashEmgSummaryEl) {
    if (emgOverview.count > 1) {
      dashEmgSummaryEl.innerHTML = `Total em <strong>${emgOverview.count} reservas</strong>: <strong id="dash-emergency-total" class="text-emerald-950 font-extrabold">${formatBRL(emgOverview.totalSavedAll)}</strong> (${emgOverview.overallProgressPercent.toFixed(1)}% de ${formatBRL(emgOverview.totalGoalAll)}) • Principal: <strong>${formatBRL(emgSummary.totalSaved)}</strong>.`;
    } else {
      const dateStr = emgSummary.deadline?.hasTargetDate ? ` • Prazo: <strong>${emgSummary.deadline.targetDateBr}</strong>` : '';
      dashEmgSummaryEl.innerHTML = `Total guardado: <strong id="dash-emergency-total" class="text-emerald-950 font-extrabold">${formatBRL(emgSummary.totalSaved)}</strong> (${emgSummary.progressPercent.toFixed(1)}% da meta de ${formatBRL(emgSummary.goalAmount)})${dateStr} • Sugestão mensal: <strong>${formatBRL(emgSummary.suggested)}</strong>.`;
    }
  }
  if (dashEmgBtnLabel) {
    dashEmgBtnLabel.textContent = emgSummary.monthHasConfirmedDeposit
      ? `+ Guardar ${formatBRL(emgSummary.suggested)}`
      : `Guardar ${formatBRL(emgSummary.suggested)}`;
  }
  if (dashReservesPillsEl) {
    const showPills = emgOverview.count > 1 || emgSummary.deadline?.hasTargetDate;
    if (showPills) {
      dashReservesPillsEl.classList.remove('hidden');
      dashReservesPillsEl.innerHTML = emgOverview.reserves.map((item) => {
        const r = item.reserve;
        const t = getReserveTheme(r.color);
        const dlText = item.deadline.hasTargetDate
          ? (item.deadline.goalReached ? ' • 🎉 Concluída' : ` • até ${item.deadline.targetDateBr}`)
          : '';
        return `
          <button type="button" onclick="openReserveInTab('${r.id}')" class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white hover:bg-emerald-50 border border-emerald-200/80 text-[11px] font-semibold text-slate-700 hover:text-emerald-900 shadow-2xs transition active:scale-95">
            <span>${escapeHTML(r.icon)}</span>
            <span class="font-bold text-slate-900">${escapeHTML(r.name)}</span>
            <span class="px-1.5 py-0.5 rounded-md text-[10px] font-bold border ${t.badge}">${item.progressPercent.toFixed(0)}%</span>
            <span class="text-slate-500 hidden sm:inline">${formatBRL(item.totalSaved)} / ${formatBRL(item.goalAmount)}${dlText}</span>
          </button>
        `;
      }).join('') + `
        <button type="button" onclick="switchTab('emergency'); openReserveModal();" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl border border-dashed border-emerald-400 text-[11px] font-bold text-emerald-700 hover:bg-emerald-100/70 transition">
          <i class="fa-solid fa-plus text-[9px]"></i>
          <span>Nova Reserva</span>
        </button>
      `;
    } else {
      dashReservesPillsEl.classList.add('hidden');
      dashReservesPillsEl.innerHTML = '';
    }
  }

  // 1. Banner Cofre de Regularização (Dívidas Congeladas dos Cartões Pausados)
  const pausedCards = dbState.cards.filter((c) => c.status === 'pausado');
  const totalCofre = pausedCards.reduce((acc, c) => acc + (parseFloat(c.saldoReferencia) || 0), 0);
  const cofreTotalEl = document.getElementById('kpi-cofre-total');
  if (cofreTotalEl) cofreTotalEl.textContent = formatBRL(totalCofre);

  // Separa Receita Já Recebida (confirmada) vs A Receber (pendente)
  const receitaRecebida = Math.round(
    monthTxs
      .filter((t) => (t.tipo === 'receita' || (t.tipo === 'terceiros' && t.terceiroModo === 'somar_receita')) && (t.status === 'pago' || t.status === 'recebido'))
      .reduce((a, b) => a + (parseFloat(b.valor) || 0), 0) * 100
  ) / 100;
  const receitaAReceber = Math.max(0, Math.round((receitaPropria - receitaRecebida) * 100) / 100);

  // Inserir valores nos cards (Receita Recebida em verde grande acima + A Receber em cinza abaixo)
  const kpiRecRealEl = document.getElementById('kpi-receita-real');
  if (kpiRecRealEl) kpiRecRealEl.textContent = formatBRL(receitaRecebida);

  const kpiRecAReceberEl = document.getElementById('kpi-receita-a-receber');
  if (kpiRecAReceberEl) kpiRecAReceberEl.textContent = formatBRL(receitaAReceber);

  document.getElementById('kpi-despesas-fixas').textContent = formatBRL(contasFixasVariaveis);
  document.getElementById('kpi-cartoes-ativos').textContent = formatBRL(cartoesAtivosMes);

  // Detalhamento de Confirmado vs Pendente nos Subtextos dos KPIs
  const recSub = document.getElementById('kpi-receita-subtext');
  if (recSub) {
    if (usadoDaReserva > 0) {
      recSub.textContent = `Previsto: ${formatBRL(receitaPropria)} + Acum.: ${formatBRL(usadoDaReserva)}`;
    } else if (terceirosReceita > 0) {
      recSub.textContent = `Previsto: ${formatBRL(receitaPropria)} (+Terc: ${formatBRL(terceirosReceita)})`;
    } else {
      recSub.textContent = `Total previsto: ${formatBRL(receitaPropria)}`;
    }
  }

  const fixSub = document.getElementById('kpi-despesas-subtext');
  if (fixSub) {
    const allCardIds = getAllCardIds();
    const fPago = monthTxs
      .filter((t) => t.tipo === 'despesa' && !getLinkedCardId(t) && !allCardIds.has(t.formaPagamento) && (t.status === 'pago' || t.status === 'recebido'))
      .reduce((a, b) => a + (parseFloat(b.valor) || 0), 0);
    const fPend = Math.max(0, contasFixasVariaveis - fPago);
    fixSub.textContent = `Pago: ${formatBRL(fPago)} | A pagar: ${formatBRL(fPend)}`;
  }

  const cartSub = document.getElementById('kpi-cartoes-subtext');
  if (cartSub) {
    const cPago = monthTxs
      .filter((t) => t.tipo === 'despesa' && activeCardIds.has(getLinkedCardId(t)) && (t.status === 'pago' || t.status === 'recebido'))
      .reduce((a, b) => a + (parseFloat(b.valor) || 0), 0);
    const cPend = Math.max(0, cartoesAtivosMes - cPago);
    cartSub.textContent = terceirosAbateCartao > 0
      ? `Abatido terceiros: -${formatBRL(terceirosAbateCartao)}`
      : `Pago: ${formatBRL(cPago)} | A pagar: ${formatBRL(cPend)}`;
  }

  // Calcula Saldo Livre em Conta Hoje (Entradas Recebidas - Gastos Pagos - Reservas Guardadas)
  const paymentSnapshot = getMonthPaymentItems(currentMonth);
  const despesasPagasMes = Math.round(
    paymentSnapshot.items.reduce((acc, item) => acc + (item.paidAmount || 0), 0) * 100
  ) / 100;
  const reservasPagasList = monthTxs.filter(
    (tx) => tx.tipo === 'despesa' && isEmergencyCategory(tx.categoria) && (tx.status === 'pago' || tx.status === 'recebido')
  );
  const reservasPagasMes = Math.round(
    reservasPagasList.reduce((acc, tx) => acc + (parseFloat(tx.valor) || 0), 0) * 100
  ) / 100;
  const reservasPendentesMes = Math.round(
    monthTxs
      .filter((tx) => tx.tipo === 'despesa' && isEmergencyCategory(tx.categoria) && tx.status !== 'pago' && tx.status !== 'recebido')
      .reduce((acc, tx) => acc + (parseFloat(tx.valor) || 0), 0) * 100
  ) / 100;
  const gastosPagosSemReserva = Math.max(0, Math.round((despesasPagasMes - reservasPagasMes) * 100) / 100);
  const saldoEmCaixa = Math.round((receitaRecebida - despesasPagasMes) * 100) / 100;

  const saldoLivreEl = document.getElementById('kpi-saldo-livre');
  const saldoCaixaLabelEl = document.getElementById('kpi-saldo-caixa-label');
  const saldoPrevistoEl = document.getElementById('kpi-saldo-livre-previsto');
  const saldoLivreHint = document.getElementById('kpi-saldo-livre-hint');
  const saldoLivreIcon = document.getElementById('kpi-saldo-livre-icon');

  // Valor principal acima (grande): Saldo em Conta (Entradas - Gastos Pagos - Reservas)
  if (saldoLivreEl) {
    saldoLivreEl.textContent = formatBRL(saldoEmCaixa);
    saldoLivreEl.className = saldoEmCaixa >= 0
      ? 'text-xl sm:text-2xl font-extrabold font-display text-emerald-600 truncate'
      : 'text-xl sm:text-2xl font-extrabold font-display text-rose-600 truncate';
  }
  if (saldoCaixaLabelEl) {
    saldoCaixaLabelEl.textContent = 'Na conta hoje';
    saldoCaixaLabelEl.className = saldoEmCaixa >= 0
      ? 'block text-[10px] font-bold uppercase tracking-wider text-emerald-600/80'
      : 'block text-[10px] font-bold uppercase tracking-wider text-rose-500/90';
  }

  // Valor logo abaixo: Saldo livre do mês se tudo for pago
  if (saldoPrevistoEl) {
    saldoPrevistoEl.textContent = formatBRL(saldoLivre);
    saldoPrevistoEl.className = saldoLivre >= 0
      ? 'text-xs sm:text-sm font-bold font-display text-slate-600 truncate'
      : 'text-xs sm:text-sm font-bold font-display text-rose-600 truncate';
  }

  if (saldoLivre >= 0) {
    if (usadoDaReserva > 0) {
      saldoLivreHint.textContent = `Coberto pela reserva • Resta ${formatBRL(saldoAcumuladoFinal)}`;
      saldoLivreHint.className = 'text-[10px] text-indigo-600 font-bold truncate max-w-[82%]';
      saldoLivreIcon.className = 'w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center text-sm';
    } else if (cum.enabled && !cum.isBeforeStart && saldoAcumuladoFinal > saldoLivre) {
      saldoLivreHint.textContent = `Acumulado total: ${formatBRL(saldoAcumuladoFinal)}`;
      saldoLivreHint.className = 'text-[10px] text-emerald-600 font-bold truncate max-w-[82%]';
      saldoLivreIcon.className = 'w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center text-sm';
    } else {
      saldoLivreHint.textContent = 'Previsão final: POSITIVO';
      saldoLivreHint.className = 'text-[10px] text-emerald-600 font-bold truncate max-w-[82%]';
      saldoLivreIcon.className = 'w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center text-sm';
    }
  } else {
    saldoLivreHint.textContent = usadoDaReserva > 0
      ? `Faltam ${formatBRL(Math.abs(saldoLivre))} mesmo após reserva`
      : 'Previsão final: NEGATIVO';
    saldoLivreHint.className = 'text-[10px] text-rose-600 font-bold truncate max-w-[82%]';
    saldoLivreIcon.className = 'w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center text-sm';
  }

  // 2.2 CARD DE SALDO LIVRE ACUMULADO (RESERVA DOS MESES ANTERIORES)
  const startMonthSelect = document.getElementById('cumulative-start-month');
  const enabledToggle = document.getElementById('cumulative-enabled-toggle');
  const modePill = document.getElementById('cum-mode-pill');
  const statusNote = document.getElementById('cum-status-note');
  const carryInEl = document.getElementById('cum-carry-in');
  const monthOwnEl = document.getElementById('cum-month-own');
  const usedInIncomeEl = document.getElementById('cum-used-in-income');
  const usedHintEl = document.getElementById('cum-used-hint');
  const usedBoxEl = document.getElementById('cum-used-box');
  const carryOutEl = document.getElementById('cum-carry-out');

  if (startMonthSelect) {
    if (startMonthSelect.options.length !== MONTHS_LIST.length) {
      startMonthSelect.innerHTML = MONTHS_LIST.map((m) => `<option value="${m.id}">${m.short}</option>`).join('');
    }
    startMonthSelect.value = cum.startMonth || currentMonth;
  }
  if (enabledToggle) enabledToggle.checked = !!cum.enabled;

  if (carryInEl) carryInEl.textContent = formatBRL(saldoAcumuladoAnterior);
  if (monthOwnEl) {
    monthOwnEl.textContent = `${saldoProprio >= 0 ? '+' : ''}${formatBRL(saldoProprio)}`;
    monthOwnEl.className = `text-sm sm:text-base font-bold font-display mt-0.5 ${saldoProprio >= 0 ? 'text-emerald-600' : 'text-rose-600'}`;
  }
  if (usedInIncomeEl) {
    usedInIncomeEl.textContent = usadoDaReserva > 0 ? `+${formatBRL(usadoDaReserva)}` : formatBRL(0);
    usedInIncomeEl.className = `text-sm sm:text-base font-bold font-display mt-0.5 ${usadoDaReserva > 0 ? 'text-indigo-700' : 'text-slate-400'}`;
  }
  if (usedBoxEl) {
    usedBoxEl.className = usadoDaReserva > 0
      ? 'bg-indigo-50 rounded-xl p-3 border border-indigo-200'
      : 'bg-white/90 rounded-xl p-3 border border-slate-200/80';
  }
  if (usedHintEl) {
    if (usadoDaReserva > 0) {
      usedHintEl.textContent = 'Entrou na receita p/ pagar contas!';
    } else if (!cum.enabled) {
      usedHintEl.textContent = 'Acúmulo pausado';
    } else if (cum.isBeforeStart) {
      usedHintEl.textContent = 'Antes do mês inicial';
    } else if (saldoProprio < 0) {
      usedHintEl.textContent = 'Sem reserva acumulada p/ cobrir';
    } else {
      usedHintEl.textContent = 'Não precisou usar (receita cobriu gastos)';
    }
  }
  if (carryOutEl) carryOutEl.textContent = formatBRL(saldoAcumuladoFinal);

  const startMonthObj = MONTHS_LIST.find((m) => m.id === cum.startMonth);
  const startLabel = startMonthObj ? startMonthObj.label : cum.startMonth;

  if (modePill && statusNote) {
    if (!cum.enabled) {
      modePill.textContent = 'Pausado';
      modePill.className = 'text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200';
      statusNote.textContent = 'O acúmulo entre meses está desativado. Ative para acumular sobras dos meses anteriores.';
    } else if (cum.isBeforeStart) {
      modePill.textContent = `Inicia em ${startMonthObj ? startMonthObj.short : cum.startMonth}`;
      modePill.className = 'text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200';
      statusNote.innerHTML = `Este mês é anterior ao início do acúmulo (<strong>${startLabel}</strong>). O saldo livre passará a acumular a partir de <strong>${startLabel}</strong>.`;
    } else if (usadoDaReserva > 0) {
      modePill.textContent = 'Reserva acionada na receita 🛡️';
      modePill.className = 'text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 border border-indigo-200';
      statusNote.innerHTML = `Os gastos superaram a receita própria em <strong>${formatBRL(Math.abs(saldoProprio))}</strong>. Entrou automaticamente <strong>+${formatBRL(usadoDaReserva)}</strong> do acumulado na receita deste mês!`;
    } else {
      modePill.textContent = `Acumulando desde ${startMonthObj ? startMonthObj.short : cum.startMonth}`;
      modePill.className = 'text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200';
      statusNote.innerHTML = saldoProprio >= 0
        ? `Receita cobriu todos os gastos! A sobra de <strong>${formatBRL(saldoProprio)}</strong> somou ao acumulado anterior (${formatBRL(saldoAcumuladoAnterior)}) → total de <strong>${formatBRL(saldoAcumuladoFinal)}</strong> para o próximo mês.`
        : `Ainda não há saldo acumulado de meses anteriores disponível para cobrir o déficit deste mês.`;
    }
  }

  // 2.5 BANNER PRINCIPAL: SALDO LIVRE EM CONTA + PREVISÃO FINAL DO MÊS
  const bannerEl = document.getElementById('dashboard-projection-banner');
  if (bannerEl) {
    const monthObj = MONTHS_LIST.find((m) => m.id === currentMonth);
    const monthLabel = monthObj ? monthObj.label : currentMonth;

    const despesasPendentes = Math.max(0, Math.round((despesasTotal - despesasPagasMes) * 100) / 100);

    const despesasTxList = monthTxs.filter((tx) => tx.tipo === 'despesa');
    const gastosPagosSemResCount = despesasTxList.filter(
      (tx) => !isEmergencyCategory(tx.categoria) && (tx.status === 'pago' || tx.status === 'recebido')
    ).length;
    const pendentesCount = despesasTxList.filter((tx) => tx.status !== 'pago' && tx.status !== 'recebido').length;
    const atrasadasCount = despesasTxList.filter((tx) => getTransactionStatusInfo(tx).statusKey === 'atrasado').length;

    const isCobertoPelaReserva = saldoProprio < 0 && usadoDaReserva > 0 && saldoLivre >= 0;
    const isPositivo = saldoLivre >= 0;
    const isCaixaPositivo = saldoEmCaixa >= 0;
    const caixaSign = saldoEmCaixa > 0 ? '+ ' : (saldoEmCaixa < 0 ? '- ' : '');
    const caixaValColor = isCaixaPositivo ? 'text-emerald-400' : 'text-rose-400';
    const prevSign = saldoLivre > 0 ? '+ ' : (saldoLivre < 0 ? '- ' : '');
    const prevBadgeClass = isPositivo
      ? 'bg-emerald-500/15 text-emerald-200 border-emerald-400/30'
      : 'bg-rose-500/20 text-rose-200 border-rose-400/40';

    const reguaHtml = `
      <!-- Régua de Composição: Entradas - Gastos Pagos - Reservas | Pendentes -->
      <div class="pt-1 flex items-center gap-2 sm:gap-3 text-[11px] sm:text-xs text-slate-300 flex-wrap">
        <div class="flex items-center gap-1.5 bg-white/5 px-2.5 py-1 rounded-lg border border-white/5">
          <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
          <span>Entradas: <strong class="text-emerald-300">${formatBRL(receitaRecebida)}</strong></span>
        </div>
        <div class="flex items-center gap-1.5 bg-white/5 px-2.5 py-1 rounded-lg border border-white/5">
          <span class="w-2 h-2 rounded-full bg-rose-400"></span>
          <span>Gastos Pagos: <strong class="text-white">${formatBRL(gastosPagosSemReserva)}</strong> (${gastosPagosSemResCount})</span>
        </div>
        <button type="button" onclick="switchTab('emergency')" class="flex items-center gap-1.5 bg-teal-500/15 hover:bg-teal-500/25 px-2.5 py-1 rounded-lg border border-teal-400/25 transition cursor-pointer" title="Ver aba Reservas">
          <span class="w-2 h-2 rounded-full bg-teal-300"></span>
          <span>Reservas: <strong class="text-teal-200">${formatBRL(reservasPagasMes)}</strong>${reservasPendentesMes > 0 ? ` <span class="text-[10px] text-amber-300">(+${formatBRL(reservasPendentesMes)} pend.)</span>` : ''}</span>
        </button>
        <div class="flex items-center gap-1.5 bg-white/5 px-2.5 py-1 rounded-lg border border-white/5">
          <span class="w-2 h-2 rounded-full bg-amber-400"></span>
          <span>A Pagar: <strong class="text-white">${formatBRL(despesasPendentes)}</strong> (${pendentesCount})</span>
        </div>
        <div class="flex items-center gap-1.5 bg-white/5 px-2.5 py-1 rounded-lg border border-white/5">
          <span class="w-2 h-2 rounded-full bg-slate-400"></span>
          <span>A Receber: <strong class="text-slate-200">${formatBRL(receitaAReceber)}</strong></span>
        </div>
      </div>
    `;

    if (isCobertoPelaReserva) {
      bannerEl.innerHTML = `
        <div class="bg-gradient-to-r from-indigo-950 via-slate-900 to-emerald-950 rounded-2xl sm:rounded-3xl p-4 sm:p-6 text-white shadow-lg relative overflow-hidden border border-indigo-400/40">
          <div class="absolute -right-10 -bottom-10 w-48 h-48 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none"></div>
          <div class="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div class="space-y-2">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-indigo-500/25 text-indigo-200 border border-indigo-400/40 shadow-sm">
                  <i class="fa-solid fa-shield-halved text-emerald-400"></i>
                  COBERTO PELO SALDO ACUMULADO 🛡️
                </span>
                <span class="text-xs text-slate-300 font-semibold px-2.5 py-0.5 rounded-md bg-white/10">${monthLabel}</span>
              </div>

              <div class="flex items-baseline gap-2.5 flex-wrap">
                <span class="text-sm sm:text-base text-slate-300 font-medium">Saldo Livre em Conta:</span>
                <span class="text-2xl sm:text-3xl font-black font-display ${caixaValColor} tracking-tight">
                  ${caixaSign}${formatBRL(Math.abs(saldoEmCaixa))}
                </span>
                <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-xs font-bold border bg-indigo-500/20 text-indigo-200 border-indigo-400/30">
                  Usado do acumulado: + ${formatBRL(usadoDaReserva)}
                </span>
              </div>

              <p class="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                Valor disponível hoje na conta após descontar gastos pagos (<strong>${formatBRL(gastosPagosSemReserva)}</strong>) e reservas (<strong>${formatBRL(reservasPagasMes)}</strong>) das entradas recebidas (<strong>${formatBRL(receitaRecebida)}</strong>). No fechamento do mês, o acumulado cobre o déficit e ainda restam <strong class="text-emerald-300">${formatBRL(saldoAcumuladoFinal)}</strong>.
              </p>

              ${reguaHtml}
            </div>

            <div class="flex sm:flex-col items-stretch gap-2 flex-shrink-0 pt-2 md:pt-0">
              <button type="button" onclick="switchTab('payments')" class="px-4 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-bold text-xs shadow-md active:scale-95 transition flex items-center justify-center gap-2">
                <i class="fa-solid fa-list-check"></i>
                <span>Checklist de Contas</span>
              </button>
              <button type="button" onclick="filterTransactionsByStatus('pendente')" class="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/20 active:scale-95 transition flex items-center justify-center gap-1.5">
                <i class="fa-solid fa-clock"></i>
                <span>Ver ${pendentesCount} Pendentes</span>
              </button>
            </div>
          </div>
        </div>
      `;
    } else if (isPositivo) {
      bannerEl.innerHTML = `
        <div class="bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 rounded-2xl sm:rounded-3xl p-4 sm:p-6 text-white shadow-lg relative overflow-hidden border border-emerald-500/40">
          <div class="absolute -right-10 -bottom-10 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <div class="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div class="space-y-2">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 shadow-sm">
                  <i class="fa-solid fa-circle-check text-emerald-400"></i>
                  PREVISÃO DO MÊS: POSITIVO ✅
                </span>
                <span class="text-xs text-slate-300 font-semibold px-2.5 py-0.5 rounded-md bg-white/10">${monthLabel}</span>
                ${(cum.enabled && !cum.isBeforeStart) ? `
                  <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-teal-500/20 text-teal-200 border border-teal-400/30">
                    <i class="fa-solid fa-layer-group text-[10px]"></i> Acumulado: ${formatBRL(saldoAcumuladoFinal)}
                  </span>
                ` : ''}
                ${atrasadasCount > 0 ? `
                  <button type="button" onclick="filterTransactionsByStatus('atrasado')" class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-500/20 text-rose-300 border border-rose-400/40 animate-pulse hover:bg-rose-500/30 transition">
                    <i class="fa-solid fa-triangle-exclamation"></i> ${atrasadasCount} em atraso
                  </button>
                ` : ''}
              </div>

              <div class="flex items-baseline gap-2.5 flex-wrap">
                <span class="text-sm sm:text-base text-slate-300 font-medium">Saldo Livre em Conta:</span>
                <span class="text-2xl sm:text-3xl font-black font-display ${caixaValColor} tracking-tight">
                  ${caixaSign}${formatBRL(Math.abs(saldoEmCaixa))}
                </span>
                <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-xs font-bold border ${prevBadgeClass}">
                  Previsão final: ${prevSign}${formatBRL(Math.abs(saldoLivre))}
                </span>
              </div>

              <p class="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                O que está livre na conta hoje: <strong>${formatBRL(receitaRecebida)}</strong> recebidos menos <strong>${formatBRL(gastosPagosSemReserva)}</strong> em gastos pagos e <strong>${formatBRL(reservasPagasMes)}</strong> guardados em reservas.
                Quando entrar o restante (<strong>${formatBRL(receitaAReceber)}</strong>) e quitar o pendente (<strong>${formatBRL(despesasPendentes)}</strong>), o mês fecha em <strong class="text-emerald-300">${prevSign}${formatBRL(Math.abs(saldoLivre))}</strong>.
              </p>

              ${reguaHtml}
            </div>

            <!-- Botões de Ação Rápida -->
            <div class="flex sm:flex-col items-stretch gap-2 flex-shrink-0 pt-2 md:pt-0">
              <button type="button" onclick="switchTab('payments')" class="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-md shadow-emerald-500/20 active:scale-95 transition flex items-center justify-center gap-2">
                <i class="fa-solid fa-list-check"></i>
                <span>Checklist de Contas</span>
              </button>
              <button type="button" onclick="filterTransactionsByStatus('pendente')" class="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/20 active:scale-95 transition flex items-center justify-center gap-1.5">
                <i class="fa-solid fa-clock"></i>
                <span>Ver ${pendentesCount} Pendentes</span>
              </button>
            </div>
          </div>
        </div>
      `;
    } else {
      const deficit = Math.abs(saldoLivre);
      bannerEl.innerHTML = `
        <div class="bg-gradient-to-r from-rose-950 via-slate-900 to-amber-950 rounded-2xl sm:rounded-3xl p-4 sm:p-6 text-white shadow-lg relative overflow-hidden border border-rose-500/40">
          <div class="absolute -right-10 -bottom-10 w-48 h-48 bg-rose-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <div class="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div class="space-y-2">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-rose-500/20 text-rose-300 border border-rose-400/40 shadow-sm animate-pulse">
                  <i class="fa-solid fa-triangle-exclamation text-rose-400"></i>
                  ALERTA: PREVISÃO NO VERMELHO (NEGATIVO) ⚠️
                </span>
                <span class="text-xs text-slate-300 font-semibold px-2.5 py-0.5 rounded-md bg-white/10">${monthLabel}</span>
              </div>

              <div class="flex items-baseline gap-2.5 flex-wrap">
                <span class="text-sm sm:text-base text-slate-300 font-medium">Saldo Livre em Conta:</span>
                <span class="text-2xl sm:text-3xl font-black font-display ${caixaValColor} tracking-tight">
                  ${caixaSign}${formatBRL(Math.abs(saldoEmCaixa))}
                </span>
                <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-xs font-bold border bg-rose-500/20 text-rose-200 border-rose-400/40">
                  Previsão final: - ${formatBRL(deficit)}
                </span>
              </div>

              <p class="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                Hoje na conta há <strong>${formatBRL(saldoEmCaixa)}</strong> (após <strong>${formatBRL(gastosPagosSemReserva)}</strong> em gastos e <strong>${formatBRL(reservasPagasMes)}</strong> em reservas), mas considerando todas as contas previstas (<strong>${formatBRL(despesasTotal)}</strong>) vs receitas (<strong>${formatBRL(receitaLiquidaReal)}</strong>), o fechamento projeta déficit de <strong class="text-rose-300">${formatBRL(deficit)}</strong>.
              </p>

              ${reguaHtml}
            </div>

            <!-- Botões de Ação Rápida -->
            <div class="flex sm:flex-col items-stretch gap-2 flex-shrink-0 pt-2 md:pt-0">
              <button type="button" onclick="switchTab('payments')" class="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-md shadow-rose-600/30 active:scale-95 transition flex items-center justify-center gap-2">
                <i class="fa-solid fa-list-check"></i>
                <span>Ajustar Contas do Mês</span>
              </button>
              <button type="button" onclick="filterTransactionsByStatus('pendente')" class="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/20 active:scale-95 transition flex items-center justify-center gap-1.5">
                <i class="fa-solid fa-clock"></i>
                <span>Ver ${pendentesCount} Pendentes</span>
              </button>
            </div>
          </div>
        </div>
      `;
    }
  }

  // 3. Atualizar Tetos Mensais (Pets/Gatos, Mercado, Delivery, Lazer)
  renderBudgetsProgress(monthTxs);

  // 4. Gráfico de Rosca por Categoria
  renderCategoryChart(monthTxs);

  // 5. Últimos Lançamentos do Mês
  renderRecentDashboardTransactions(monthTxs);
}

function renderBudgetsProgress(monthTxs) {
  ensureBudgetsSetup();
  const container = document.getElementById('budgets-list-container');
  const summaryBox = document.getElementById('budgets-total-summary');
  const modePill = document.getElementById('budgets-count-mode-pill');
  if (!container) return;

  const settings = getBudgetSettings();
  const allItems = getBudgetItems();
  const activeItems = allItems.filter((item) => item.active !== false && (parseFloat(item.limit) || 0) > 0);
  const allCardIds = new Set((dbState?.cards || []).map((c) => c.id));
  const alertsEnabled = settings.enableAlertsAndBell !== false;
  const includeCards = settings.includeActiveCards !== false;

  if (modePill) {
    const modeLabel = settings.countMode === 'paid' ? 'Somente Pagas' : 'Pagas + Pendentes';
    modePill.textContent = includeCards ? `${modeLabel} • Com cartões` : `${modeLabel} • Sem cartões`;
  }

  // Filtra despesas conforme regras configuradas (pagas/pendentes e inclusão de cartões)
  const eligibleTxs = (monthTxs || []).filter((tx) => isTxEligibleForBudgets(tx, settings, allCardIds));

  if (activeItems.length === 0) {
    if (summaryBox) summaryBox.classList.add('hidden');
    container.innerHTML = `
      <div class="p-6 text-center rounded-2xl bg-slate-50 border border-dashed border-slate-200 space-y-2">
        <p class="text-xs font-bold text-slate-700">Nenhum teto mensal ativo no momento</p>
        <p class="text-[11px] text-slate-500">Clique em <strong>Configurar</strong> para definir limites por categoria e alertas.</p>
        <button type="button" onclick="openBudgetsModal()" class="mt-1 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition">
          <i class="fa-solid fa-sliders mr-1"></i>Configurar Tetos
        </button>
      </div>
    `;
    renderNotificationBell();
    return;
  }

  const globalAlertPct = parseInt(settings.alertThresholdPct, 10) || 80;
  let totalCombinedSpent = 0;
  let totalCombinedLimit = 0;

  const cardsHtml = activeItems.map((item) => {
    const spent = Math.round(
      eligibleTxs
        .filter((tx) => txMatchesBudgetItem(tx, item))
        .reduce((acc, tx) => acc + (parseFloat(tx.valor) || 0), 0) * 100
    ) / 100;
    const limit = parseFloat(item.limit) || 0;
    const pct = limit > 0 ? Math.round((spent / limit) * 100) : (spent > 0 ? 100 : 0);
    const alertAt = (item.alertPct !== null && item.alertPct !== undefined && !isNaN(parseInt(item.alertPct, 10)))
      ? parseInt(item.alertPct, 10)
      : globalAlertPct;

    totalCombinedSpent += spent;
    totalCombinedLimit += limit;

    let barColorClass = 'bg-emerald-500';
    let statusText = limit > 0 ? `Restam ${formatBRL(Math.max(0, limit - spent))}` : 'Sem limite definido';
    let statusClass = 'text-emerald-700';
    let cardBorderClass = 'border-slate-200/80 hover:border-emerald-300 bg-slate-50 hover:bg-emerald-50/50';
    let alertBadgeHtml = '';

    if (limit > 0 && spent > limit) {
      if (alertsEnabled) {
        barColorClass = 'bg-rose-500';
        statusClass = 'text-rose-600 font-semibold';
        cardBorderClass = 'border-rose-200/90 hover:border-rose-300 bg-rose-50/35 hover:bg-rose-50/60';
        alertBadgeHtml = `<span class="px-1.5 py-0.5 rounded-md text-[9px] font-extrabold bg-rose-100 text-rose-700 uppercase">Excedido</span>`;
      } else {
        barColorClass = 'bg-slate-500';
        statusClass = 'text-slate-600 font-semibold';
      }
      statusText = `Excedeu em ${formatBRL(spent - limit)}`;
    } else if (limit > 0 && pct >= alertAt) {
      if (alertsEnabled) {
        barColorClass = 'bg-amber-500';
        statusText = `Atenção (${alertAt}%+): restam ${formatBRL(Math.max(0, limit - spent))}`;
        statusClass = 'text-amber-700 font-medium';
        cardBorderClass = 'border-amber-200/90 hover:border-amber-300 bg-amber-50/30 hover:bg-amber-50/60';
        alertBadgeHtml = `<span class="px-1.5 py-0.5 rounded-md text-[9px] font-extrabold bg-amber-100 text-amber-800 uppercase">Alerta ${alertAt}%</span>`;
      } else {
        statusText = `Restam ${formatBRL(Math.max(0, limit - spent))}`;
      }
    }

    const catDotColor = item.color || getCategoryMeta(item.categories?.[0] || item.name)?.color || '#10b981';

    return `
      <div onclick="filterTransactionsByBudget('${escapeHTML(item.id)}')" class="p-3.5 rounded-xl border cursor-pointer transition group ${cardBorderClass}">
        <div class="flex items-center justify-between gap-2 mb-1.5">
          <div class="flex items-center gap-2 min-w-0">
            <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background-color: ${escapeHTML(catDotColor)}"></span>
            <span class="text-xs font-bold text-slate-800 group-hover:text-emerald-700 transition truncate">${escapeHTML(item.name)}</span>
            ${alertBadgeHtml}
          </div>
          <div class="text-right shrink-0">
            <span class="text-xs font-bold text-slate-900">${formatBRL(spent)}</span>
            <span class="text-[11px] text-slate-400 font-normal"> / <span>${formatBRL(limit)}</span></span>
          </div>
        </div>
        <div class="w-full h-2.5 bg-slate-200/90 rounded-full overflow-hidden">
          <div class="h-full ${barColorClass} rounded-full transition-all duration-500" style="width: ${Math.min(pct, 100)}%"></div>
        </div>
        <div class="flex justify-between items-center text-[11px] mt-1">
          <span class="${statusClass}">${statusText}</span>
          <span class="font-semibold text-slate-600">${pct}%</span>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = cardsHtml;

  // Atualiza barra de resumo total
  if (summaryBox) {
    if (settings.showSummaryBar && activeItems.length > 0) {
      summaryBox.classList.remove('hidden');
      const totalPct = totalCombinedLimit > 0 ? Math.round((totalCombinedSpent / totalCombinedLimit) * 100) : 0;
      const sumSpentEl = document.getElementById('budgets-summary-spent');
      const sumTotalEl = document.getElementById('budgets-summary-total');
      const sumPctEl = document.getElementById('budgets-summary-pct');
      const sumBarEl = document.getElementById('budgets-summary-bar');
      if (sumSpentEl) sumSpentEl.textContent = formatBRL(totalCombinedSpent);
      if (sumTotalEl) sumTotalEl.textContent = formatBRL(totalCombinedLimit);
      if (sumPctEl) {
        sumPctEl.textContent = `${totalPct}%`;
        sumPctEl.className = (alertsEnabled && totalPct > 100)
          ? 'ml-1.5 text-[11px] font-bold text-rose-600'
          : ((alertsEnabled && totalPct >= globalAlertPct) ? 'ml-1.5 text-[11px] font-bold text-amber-700' : 'ml-1.5 text-[11px] font-bold text-emerald-700');
      }
      if (sumBarEl) {
        sumBarEl.style.width = `${Math.min(totalPct, 100)}%`;
        sumBarEl.className = (alertsEnabled && totalPct > 100)
          ? 'h-full bg-rose-500 rounded-full transition-all duration-500'
          : ((alertsEnabled && totalPct >= globalAlertPct) ? 'h-full bg-amber-500 rounded-full transition-all duration-500' : 'h-full bg-emerald-500 rounded-full transition-all duration-500');
      }
    } else {
      summaryBox.classList.add('hidden');
    }
  }

  renderNotificationBell();
}

function filterTransactionsByStatusFilterHelper(txs, statusFilter) {
  if (!statusFilter || statusFilter === 'all') return txs;
  return txs.filter((tx) => {
    const info = getTransactionStatusInfo(tx);
    if (statusFilter === 'pendente') return info.statusKey === 'pendente' || info.statusKey === 'hoje' || info.statusKey === 'proximo';
    if (statusFilter === 'atrasado') return info.statusKey === 'atrasado';
    if (statusFilter === 'pago') return info.statusKey === 'pago';
    return true;
  });
}

function buildDashboardChartData(mode, filteredTxs, allMonthTxs, cfg) {
  const statusFilter = (cfg && cfg.statusOverride) || 'all';
  const statusTxs = filterTransactionsByStatusFilterHelper(allMonthTxs || [], statusFilter);

  if (mode === 'receita_despesa') {
    const receitas = statusTxs
      .filter((tx) => tx.tipo === 'receita' || (tx.tipo === 'terceiros' && tx.terceiroModo === 'somar_receita'))
      .reduce((acc, tx) => acc + (parseFloat(tx.valor) || 0), 0);
    const reservas = statusTxs
      .filter((tx) => tx.tipo === 'despesa' && isEmergencyCategory(tx.categoria))
      .reduce((acc, tx) => acc + (parseFloat(tx.valor) || 0), 0);
    const despesasSemReserva = statusTxs
      .filter((tx) => tx.tipo === 'despesa' && !isEmergencyCategory(tx.categoria))
      .reduce((acc, tx) => acc + (parseFloat(tx.valor) || 0), 0);

    const items = [];
    if (receitas > 0) items.push({ label: '💰 Receitas', value: Math.round(receitas * 100) / 100, color: '#10b981', action: { kind: 'receita' } });
    if (despesasSemReserva > 0) items.push({ label: '💸 Despesas', value: Math.round(despesasSemReserva * 100) / 100, color: '#f43f5e', action: { kind: 'despesa' } });
    if (reservas > 0) items.push({ label: '🛡️ Reservas', value: Math.round(reservas * 100) / 100, color: '#14b8a6', action: { kind: 'category', value: getEmergencyCategoryName() } });

    return {
      title: 'Receita × Despesa',
      subtitle: 'Comparativo de entradas, gastos e reservas do mês',
      items
    };
  }

  if (mode === 'victor_rafa') {
    const compareBy = cfg?.coupleCompareBy === 'lancadoPor' ? 'lancadoPor' : 'responsavel';
    const includeShared = !!cfg?.includeSharedInCoupleChart;
    const expenseTxs = statusTxs.filter((tx) => tx.tipo === 'despesa');

    const totals = { Victor: 0, Rafaela: 0, Casa: 0, Gatos: 0 };
    expenseTxs.forEach((tx) => {
      const val = parseFloat(tx.valor) || 0;
      const key = compareBy === 'lancadoPor' ? (tx.lancadoPor || 'Victor') : (tx.responsavel || 'Casa');
      if (key === 'Victor') totals.Victor += val;
      else if (key === 'Rafaela') totals.Rafaela += val;
      else if (key === 'Gatos') totals.Gatos += val;
      else totals.Casa += val;
    });

    const items = [];
    if (totals.Victor > 0) items.push({ label: '🧔 Victor', value: Math.round(totals.Victor * 100) / 100, color: '#10b981', action: { kind: 'person', value: 'Victor', by: compareBy } });
    if (totals.Rafaela > 0) items.push({ label: '👩 Rafaela', value: Math.round(totals.Rafaela * 100) / 100, color: '#f43f5e', action: { kind: 'person', value: 'Rafaela', by: compareBy } });
    if (includeShared && compareBy === 'responsavel') {
      if (totals.Casa > 0) items.push({ label: '🏡 Casa', value: Math.round(totals.Casa * 100) / 100, color: '#3b82f6', action: { kind: 'person', value: 'Casa', by: compareBy } });
      if (totals.Gatos > 0) items.push({ label: '🐾 Gatos', value: Math.round(totals.Gatos * 100) / 100, color: '#ec4899', action: { kind: 'person', value: 'Gatos', by: compareBy } });
    }

    return {
      title: 'Victor × Rafaela',
      subtitle: compareBy === 'lancadoPor' ? 'Quem lançou mais despesas no mês' : 'Quem está gastando mais no mês',
      items
    };
  }

  if (mode === 'forma_pagamento') {
    const expenseTxs = statusTxs.filter((tx) => tx.tipo === 'despesa');
    const cardMap = {};
    (dbState?.cards || []).forEach((c) => { cardMap[c.id] = c; });
    const payTotals = {};

    expenseTxs.forEach((tx) => {
      const linkedCardId = getLinkedCardId(tx);
      const methodKey = linkedCardId || tx.formaPagamento || 'pix';
      payTotals[methodKey] = (payTotals[methodKey] || 0) + (parseFloat(tx.valor) || 0);
    });

    const items = Object.entries(payTotals)
      .sort((a, b) => b[1] - a[1])
      .map(([key, val], idx) => {
        if (key === 'pix') return { label: '⚡ Pix', value: Math.round(val * 100) / 100, color: '#10b981', action: { kind: 'payment', value: 'pix' } };
        if (key === 'dinheiro') return { label: '💵 Dinheiro / Débito', value: Math.round(val * 100) / 100, color: '#0ea5e9', action: { kind: 'payment', value: 'dinheiro' } };
        const card = cardMap[key];
        return {
          label: card ? `💳 ${card.nome}` : '💳 Cartão',
          value: Math.round(val * 100) / 100,
          color: (card && card.cor) || CATEGORY_FALLBACK_COLORS[idx % CATEGORY_FALLBACK_COLORS.length],
          action: { kind: 'payment', value: key }
        };
      });

    return {
      title: 'Por Forma de Pagamento',
      subtitle: 'Distribuição entre Pix, Débito e Cartões Ativos',
      items
    };
  }

  // Padrão: 'categorias'
  const categoryTotals = {};
  (filteredTxs || []).forEach((tx) => {
    const cat = (tx.categoria || 'Sem Categoria').trim();
    categoryTotals[cat] = (categoryTotals[cat] || 0) + (parseFloat(tx.valor) || 0);
  });

  const rawNames = Object.keys(categoryTotals).sort((a, b) => {
    const aEmg = isEmergencyCategory(a) ? 0 : 1;
    const bEmg = isEmergencyCategory(b) ? 0 : 1;
    if (aEmg !== bEmg) return aEmg - bEmg;
    return categoryTotals[b] - categoryTotals[a];
  });

  const items = rawNames.map((name) => {
    const meta = getCategoryMeta(name);
    return {
      label: `${meta.icon || '🏷️'} ${name}`,
      value: Math.round(categoryTotals[name] * 100) / 100,
      color: meta.color || '#64748b',
      action: { kind: 'category', value: name }
    };
  });

  return {
    title: 'Dashboard por Categoria',
    subtitle: 'Toque para abrir o Dashboard completo e filtrar',
    items
  };
}

function renderCategoryChart(monthTxs) {
  const chartCanvas = document.getElementById('category-chart');
  const emptyState = document.getElementById('chart-empty-state');
  const monthLabel = document.getElementById('chart-month-label');
  const titleEl = document.getElementById('overview-chart-title');
  const subEl = document.getElementById('overview-chart-subtitle');
  if (!chartCanvas) return;

  const cfg = getDashboardConfig();
  const monthObj = MONTHS_LIST.find((m) => m.id === currentMonth);
  if (monthLabel) monthLabel.textContent = monthObj ? monthObj.short : currentMonth;

  const mode = cfg.overviewChartMode || 'categorias';
  const statusFiltered = filterTransactionsByStatusFilterHelper(monthTxs || [], cfg.defaultStatusFilter || 'all');
  const expenseOnly = statusFiltered.filter((tx) => tx.tipo === 'despesa');

  const built = buildDashboardChartData(mode, expenseOnly, monthTxs || [], {
    ...cfg,
    statusOverride: cfg.defaultStatusFilter || 'all'
  });

  if (titleEl) titleEl.textContent = built.title;
  if (subEl) subEl.textContent = built.subtitle;

  if (categoryChartInstance) {
    categoryChartInstance.destroy();
    categoryChartInstance = null;
  }

  if (!built.items || built.items.length === 0) {
    if (emptyState) emptyState.classList.remove('hidden');
    chartCanvas.style.display = 'none';
    return;
  }

  if (emptyState) emptyState.classList.add('hidden');
  chartCanvas.style.display = 'block';

  const isBar = cfg.defaultChartStyle === 'bar';
  const labels = built.items.map((i) => i.label);
  const data = built.items.map((i) => i.value);
  const colors = built.items.map((i) => i.color);

  categoryChartInstance = new Chart(chartCanvas, {
    type: isBar ? 'bar' : 'doughnut',
    data: {
      labels,
      datasets: [{
        data,
        backgroundColor: colors,
        borderWidth: isBar ? 0 : 2,
        borderColor: '#ffffff',
        borderRadius: isBar ? 8 : 0,
        hoverOffset: isBar ? 0 : 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: isBar ? 'y' : 'x',
      scales: isBar ? {
        x: { grid: { color: '#f1f5f9' }, ticks: { font: { size: 10 }, callback: (v) => `R$ ${v}` } },
        y: { grid: { display: false }, ticks: { font: { size: 10 } } }
      } : undefined,
      plugins: {
        legend: {
          display: !isBar,
          position: 'bottom',
          labels: {
            boxWidth: 12,
            font: { size: 11, family: 'Inter' },
            padding: 10
          }
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              const val = context.raw || 0;
              return ` ${context.label}: ${formatBRL(val)}`;
            }
          }
        }
      },
      cutout: isBar ? undefined : '68%'
    }
  });
}

// ============================================================
// 6.5 ABA 1.5: PÁGINA EXCLUSIVA DO DASHBOARD PERSONALIZÁVEL
// ============================================================

let lastAnalyticsTopCategory = null;
let activeBudgetRoleFilter = null;

window.setAnalyticsViewMode = function(mode) {
  const valid = ['categorias', 'receita_despesa', 'victor_rafa', 'forma_pagamento'];
  analyticsViewMode = valid.includes(mode) ? mode : 'categorias';
  valid.forEach((m) => {
    const btn = document.getElementById(`analytics-mode-${m}`);
    if (!btn) return;
    if (m === analyticsViewMode) {
      btn.className = 'px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 text-white shadow-xs transition whitespace-nowrap';
    } else {
      btn.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900 transition whitespace-nowrap';
    }
  });
  renderAnalyticsTab();
};

window.setCoupleCompareBy = function(byMode) {
  ensureDashboardConfigSetup();
  dbState.dashboardConfig.coupleCompareBy = byMode === 'lancadoPor' ? 'lancadoPor' : 'responsavel';
  saveDatabase(currentUser);
};

window.filterTransactionsByPerson = function(personName, byMode = null) {
  if (!personName) return;
  const cfg = getDashboardConfig();
  const mode = byMode || cfg.coupleCompareBy || 'responsavel';

  activeBudgetRoleFilter = null;
  switchTab('transactions');

  cameFromAnalytics = true;
  const backBtn = document.getElementById('btn-back-to-analytics');
  if (backBtn) backBtn.classList.remove('hidden');

  const searchInput = document.getElementById('filter-search');
  const typeSelect = document.getElementById('filter-type');
  const catSelect = document.getElementById('filter-category');
  const paySelect = document.getElementById('filter-payment');
  const statusSelect = document.getElementById('filter-status');

  if (typeSelect) typeSelect.value = 'despesa';
  if (catSelect) catSelect.value = 'all';
  if (paySelect) paySelect.value = 'all';
  if (statusSelect) statusSelect.value = analyticsFilterStatus || 'all';
  if (searchInput) searchInput.value = personName;

  renderTransactionsTab();
  showToast(`Filtrando despesas de ${personName} (${mode === 'lancadoPor' ? 'lançado por' : 'responsável'})`, 'info');
  const tabEl = document.getElementById('tab-transactions');
  if (tabEl) tabEl.scrollIntoView({ behavior: 'smooth' });
};

window.filterTransactionsByPaymentMethod = function(methodId) {
  if (!methodId) return;
  activeBudgetRoleFilter = null;
  switchTab('transactions');

  cameFromAnalytics = true;
  const backBtn = document.getElementById('btn-back-to-analytics');
  if (backBtn) backBtn.classList.remove('hidden');

  const searchInput = document.getElementById('filter-search');
  const typeSelect = document.getElementById('filter-type');
  const catSelect = document.getElementById('filter-category');
  const paySelect = document.getElementById('filter-payment');
  const statusSelect = document.getElementById('filter-status');

  if (searchInput) searchInput.value = '';
  if (typeSelect) typeSelect.value = 'despesa';
  if (catSelect) catSelect.value = 'all';
  if (statusSelect) statusSelect.value = analyticsFilterStatus || 'all';
  if (paySelect) {
    updatePaymentMethodDropdowns();
    paySelect.value = methodId;
  }

  renderTransactionsTab();
  showToast('Extrato filtrado por forma de pagamento!', 'info');
  const tabEl = document.getElementById('tab-transactions');
  if (tabEl) tabEl.scrollIntoView({ behavior: 'smooth' });
};

window.openDashboardConfigModal = function() {
  ensureDashboardConfigSetup();
  const cfg = getDashboardConfig();

  const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.value = val; };
  const setChk = (id, val) => { const el = document.getElementById(id); if (el) el.checked = !!val; };

  setVal('dash-cfg-overview-mode', cfg.overviewChartMode);
  setVal('dash-cfg-chart-style', cfg.defaultChartStyle);
  setVal('dash-cfg-status-filter', cfg.defaultStatusFilter);
  setVal('dash-cfg-couple-by', cfg.coupleCompareBy);
  setChk('dash-cfg-include-shared', cfg.includeSharedInCoupleChart);

  setChk('dash-cfg-w-recdesp', cfg.widgets.receitaDespesa);
  setChk('dash-cfg-w-vr', cfg.widgets.victorVsRafa);
  setChk('dash-cfg-w-cat', cfg.widgets.categorias);
  setChk('dash-cfg-w-resp', cfg.widgets.responsaveis);
  setChk('dash-cfg-w-pay', cfg.widgets.formaPagamento);

  const modal = document.getElementById('modal-dashboard-config');
  if (modal) modal.classList.remove('hidden');
};

window.closeDashboardConfigModal = function() {
  const modal = document.getElementById('modal-dashboard-config');
  if (modal) modal.classList.add('hidden');
};

window.handleSaveDashboardConfig = function(e) {
  if (e && e.preventDefault) e.preventDefault();
  ensureDashboardConfigSetup();

  const overviewChartMode = document.getElementById('dash-cfg-overview-mode')?.value || 'categorias';
  const defaultChartStyle = document.getElementById('dash-cfg-chart-style')?.value === 'bar' ? 'bar' : 'doughnut';
  const defaultStatusFilter = document.getElementById('dash-cfg-status-filter')?.value === 'pago' ? 'pago' : 'all';
  const coupleCompareBy = document.getElementById('dash-cfg-couple-by')?.value === 'lancadoPor' ? 'lancadoPor' : 'responsavel';
  const includeSharedInCoupleChart = !!document.getElementById('dash-cfg-include-shared')?.checked;

  dbState.dashboardConfig = {
    overviewChartMode,
    defaultChartStyle,
    defaultStatusFilter,
    coupleCompareBy,
    includeSharedInCoupleChart,
    widgets: {
      receitaDespesa: !!document.getElementById('dash-cfg-w-recdesp')?.checked,
      victorVsRafa: !!document.getElementById('dash-cfg-w-vr')?.checked,
      categorias: !!document.getElementById('dash-cfg-w-cat')?.checked,
      responsaveis: !!document.getElementById('dash-cfg-w-resp')?.checked,
      formaPagamento: !!document.getElementById('dash-cfg-w-pay')?.checked
    }
  };

  // Aplica imediatamente o modo, estilo e filtro salvos no Dashboard
  analyticsViewMode = overviewChartMode;
  analyticsChartType = defaultChartStyle;
  analyticsFilterStatus = defaultStatusFilter;
  const statusEl = document.getElementById('analytics-filter-status');
  if (statusEl) statusEl.value = defaultStatusFilter;

  saveDatabase(currentUser);
  closeDashboardConfigModal();
  showToast('Configurações do Dashboard salvas! 📊', 'success');
};

window.resetDashboardConfig = function() {
  ensureDashboardConfigSetup();
  dbState.dashboardConfig = JSON.parse(JSON.stringify(DEFAULT_DASHBOARD_CONFIG));
  analyticsViewMode = DEFAULT_DASHBOARD_CONFIG.overviewChartMode;
  analyticsChartType = DEFAULT_DASHBOARD_CONFIG.defaultChartStyle;
  analyticsFilterStatus = DEFAULT_DASHBOARD_CONFIG.defaultStatusFilter;
  saveDatabase(currentUser);
  openDashboardConfigModal();
  showToast('Configurações padrão do Dashboard restauradas!', 'info');
};

function renderReceitaDespesaWidget(allMonthTxs, statusFilter) {
  const widgetEl = document.getElementById('analytics-widget-receita-despesa');
  if (!widgetEl) return;

  const statusTxs = filterTransactionsByStatusFilterHelper(allMonthTxs || [], statusFilter);
  const receita = Math.round(
    statusTxs
      .filter((tx) => tx.tipo === 'receita' || (tx.tipo === 'terceiros' && tx.terceiroModo === 'somar_receita'))
      .reduce((acc, tx) => acc + (parseFloat(tx.valor) || 0), 0) * 100
  ) / 100;
  const despesa = Math.round(
    statusTxs
      .filter((tx) => tx.tipo === 'despesa')
      .reduce((acc, tx) => acc + (parseFloat(tx.valor) || 0), 0) * 100
  ) / 100;
  const saldo = Math.round((receita - despesa) * 100) / 100;
  const ratioPct = receita > 0 ? Math.round((despesa / receita) * 100) : (despesa > 0 ? 100 : 0);
  const savePct = receita > 0 ? Math.round(((receita - despesa) / receita) * 100) : 0;

  const recEl = document.getElementById('analytics-re-receita');
  const despEl = document.getElementById('analytics-re-despesa');
  const saldoEl = document.getElementById('analytics-re-saldo');
  const ratePill = document.getElementById('analytics-rev-exp-rate-pill');
  const ratioPctEl = document.getElementById('analytics-re-ratio-pct');
  const ratioBarEl = document.getElementById('analytics-re-ratio-bar');

  if (recEl) recEl.textContent = formatBRL(receita);
  if (despEl) despEl.textContent = formatBRL(despesa);
  if (saldoEl) {
    saldoEl.textContent = `${saldo >= 0 ? '+' : ''}${formatBRL(saldo)}`;
    saldoEl.className = `text-sm sm:text-base font-extrabold font-display mt-0.5 truncate ${saldo >= 0 ? 'text-emerald-700' : 'text-rose-600'}`;
  }
  if (ratePill) {
    ratePill.textContent = saldo >= 0 ? `Sobra: ${savePct}%` : `Déficit: ${Math.abs(savePct)}%`;
    ratePill.className = saldo >= 0
      ? 'text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200'
      : 'text-[11px] font-bold px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200';
  }
  if (ratioPctEl) ratioPctEl.textContent = `${ratioPct}% da receita`;
  if (ratioBarEl) {
    ratioBarEl.style.width = `${Math.min(ratioPct, 100)}%`;
    ratioBarEl.className = ratioPct > 100
      ? 'h-full bg-rose-600 rounded-full transition-all duration-500'
      : (ratioPct >= 80 ? 'h-full bg-amber-500 rounded-full transition-all duration-500' : 'h-full bg-emerald-500 rounded-full transition-all duration-500');
  }

  // Evolução últimos 6 meses (Receita x Despesa)
  const revExpCanvas = document.getElementById('analytics-rev-exp-chart');
  if (analyticsRevExpChartInstance) {
    analyticsRevExpChartInstance.destroy();
    analyticsRevExpChartInstance = null;
  }
  if (revExpCanvas) {
    const currIdx = MONTHS_LIST.findIndex((m) => m.id === currentMonth);
    const startIdx = Math.max(0, currIdx - 5);
    const endIdx = Math.min(MONTHS_LIST.length, Math.max(startIdx + 6, currIdx + 1));
    const sliceMonths = MONTHS_LIST.slice(startIdx, endIdx);

    const mLabels = sliceMonths.map((m) => m.short);
    const mReceitas = [];
    const mDespesas = [];
    sliceMonths.forEach((m) => {
      const totals = getMonthFinancialTotals(m.id);
      mReceitas.push(Math.round((totals.receitaLiquidaReal || 0) * 100) / 100);
      mDespesas.push(Math.round(((totals.contasFixasVariaveis || 0) + (totals.cartoesAtivosMes || 0)) * 100) / 100);
    });

    analyticsRevExpChartInstance = new Chart(revExpCanvas, {
      type: 'bar',
      data: {
        labels: mLabels,
        datasets: [
          { label: 'Receitas', data: mReceitas, backgroundColor: '#10b981', borderRadius: 6 },
          { label: 'Despesas', data: mDespesas, backgroundColor: '#f43f5e', borderRadius: 6 }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { boxWidth: 10, font: { size: 10, family: 'Inter' }, padding: 8 }
          },
          tooltip: {
            callbacks: {
              label: (ctx) => ` ${ctx.dataset.label}: ${formatBRL(ctx.raw || 0)}`
            }
          }
        },
        scales: {
          x: { grid: { display: false }, ticks: { font: { size: 10 } } },
          y: { grid: { color: '#f1f5f9' }, ticks: { font: { size: 10 }, callback: (v) => `R$ ${v}` } }
        }
      }
    });
  }
}

function renderVictorVsRafaWidget(allMonthTxs, statusFilter, cfg) {
  const compareBy = cfg?.coupleCompareBy === 'lancadoPor' ? 'lancadoPor' : 'responsavel';
  const btnResp = document.getElementById('btn-vr-by-responsavel');
  const btnLanc = document.getElementById('btn-vr-by-lancadoPor');
  const subEl = document.getElementById('analytics-vr-subtitle');

  if (btnResp) {
    btnResp.className = compareBy === 'responsavel'
      ? 'px-2.5 py-1 rounded-lg text-[11px] font-bold bg-white text-emerald-700 shadow-2xs transition'
      : 'px-2.5 py-1 rounded-lg text-[11px] font-semibold text-slate-500 hover:text-slate-800 transition';
  }
  if (btnLanc) {
    btnLanc.className = compareBy === 'lancadoPor'
      ? 'px-2.5 py-1 rounded-lg text-[11px] font-bold bg-white text-emerald-700 shadow-2xs transition'
      : 'px-2.5 py-1 rounded-lg text-[11px] font-semibold text-slate-500 hover:text-slate-800 transition';
  }
  if (subEl) {
    subEl.textContent = compareBy === 'lancadoPor'
      ? 'Comparando por quem lançou cada despesa no app'
      : 'Comparando despesas atribuídas a Victor vs Rafaela';
  }

  const expenses = filterTransactionsByStatusFilterHelper(allMonthTxs || [], statusFilter)
    .filter((tx) => tx.tipo === 'despesa');

  let victorVal = 0; let victorCount = 0; const victorCats = {};
  let rafaVal = 0; let rafaCount = 0; const rafaCats = {};
  let casaVal = 0; let gatosVal = 0;

  expenses.forEach((tx) => {
    const val = parseFloat(tx.valor) || 0;
    const person = compareBy === 'lancadoPor' ? (tx.lancadoPor || 'Victor') : (tx.responsavel || 'Casa');
    const cat = tx.categoria || 'Outros';
    if (person === 'Victor') {
      victorVal += val;
      victorCount++;
      victorCats[cat] = (victorCats[cat] || 0) + val;
    } else if (person === 'Rafaela') {
      rafaVal += val;
      rafaCount++;
      rafaCats[cat] = (rafaCats[cat] || 0) + val;
    } else if (person === 'Gatos') {
      gatosVal += val;
    } else if (person === 'Casa') {
      casaVal += val;
    }
  });

  const duoTotal = victorVal + rafaVal;
  const victorPct = duoTotal > 0 ? Math.round((victorVal / duoTotal) * 100) : 50;
  const rafaPct = duoTotal > 0 ? (100 - victorPct) : 50;
  const diff = Math.abs(victorVal - rafaVal);

  const topCatText = (catsObj, count) => {
    const top = Object.entries(catsObj).sort((a, b) => b[1] - a[1])[0];
    if (!top) return `${count} lançamentos`;
    return `${count} lanç. • Maior: ${top[0]}`;
  };

  const leaderEl = document.getElementById('analytics-vr-leader-banner');
  if (leaderEl) {
    if (duoTotal === 0) {
      leaderEl.className = 'p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs sm:text-sm font-semibold text-slate-500';
      leaderEl.innerHTML = `Nenhuma despesa individual registrada para Victor ou Rafaela neste mês (troque para <strong>"Quem lançou"</strong> acima se todos os gastos estiverem em <em>Casa</em>).`;
    } else if (Math.abs(victorVal - rafaVal) < 0.01) {
      leaderEl.className = 'p-3.5 rounded-2xl bg-indigo-50 border border-indigo-200 text-xs sm:text-sm font-bold text-indigo-900';
      leaderEl.innerHTML = `🤝 Empate exato! Victor e Rafaela gastaram <strong>${formatBRL(victorVal)}</strong> cada um neste mês.`;
    } else if (victorVal > rafaVal) {
      leaderEl.className = 'p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm font-semibold text-emerald-950';
      leaderEl.innerHTML = `🧔 <strong>Victor</strong> está gastando <strong class="text-emerald-700">${formatBRL(diff)} a mais</strong> que Rafaela neste mês (${victorPct}% × ${rafaPct}%).`;
    } else {
      leaderEl.className = 'p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs sm:text-sm font-semibold text-rose-950';
      leaderEl.innerHTML = `👩 <strong>Rafaela</strong> está gastando <strong class="text-rose-600">${formatBRL(diff)} a mais</strong> que Victor neste mês (${rafaPct}% × ${victorPct}%).`;
    }
  }

  const vPctEl = document.getElementById('analytics-vr-victor-pct');
  const rPctEl = document.getElementById('analytics-vr-rafa-pct');
  const vBarEl = document.getElementById('analytics-vr-victor-bar');
  const vValEl = document.getElementById('analytics-vr-victor-val');
  const rValEl = document.getElementById('analytics-vr-rafa-val');
  const vMetaEl = document.getElementById('analytics-vr-victor-meta');
  const rMetaEl = document.getElementById('analytics-vr-rafa-meta');
  const casaEl = document.getElementById('analytics-vr-casa-val');
  const gatosEl = document.getElementById('analytics-vr-gatos-val');
  const sharedNoteEl = document.getElementById('analytics-vr-shared-note');

  if (vPctEl) vPctEl.textContent = `${victorPct}%`;
  if (rPctEl) rPctEl.textContent = `${rafaPct}%`;
  if (vBarEl) vBarEl.style.width = `${victorPct}%`;
  if (vValEl) vValEl.textContent = formatBRL(victorVal);
  if (rValEl) rValEl.textContent = formatBRL(rafaVal);
  if (vMetaEl) vMetaEl.textContent = topCatText(victorCats, victorCount);
  if (rMetaEl) rMetaEl.textContent = topCatText(rafaCats, rafaCount);
  if (casaEl) casaEl.textContent = formatBRL(casaVal);
  if (gatosEl) gatosEl.textContent = formatBRL(gatosVal);
  if (sharedNoteEl) {
    if (compareBy === 'lancadoPor') sharedNoteEl.classList.add('hidden');
    else sharedNoteEl.classList.remove('hidden');
  }
}

window.setAnalyticsFilterType = function(type) {
  analyticsFilterType = type || 'despesa';
  ['despesa', 'receita', 'all'].forEach((key) => {
    const btn = document.getElementById(`analytics-type-${key}`);
    if (!btn) return;
    if (key === analyticsFilterType) {
      btn.className = 'px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 text-white shadow-xs transition';
    } else {
      btn.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900 transition';
    }
  });
  renderAnalyticsTab();
};

window.onAnalyticsFilterChange = function() {
  const statusEl = document.getElementById('analytics-filter-status');
  const respEl = document.getElementById('analytics-filter-resp');
  analyticsFilterStatus = statusEl ? statusEl.value : 'all';
  analyticsFilterResp = respEl ? respEl.value : 'all';
  renderAnalyticsTab();
};

window.setAnalyticsChartType = function(mode) {
  analyticsChartType = mode === 'bar' ? 'bar' : 'doughnut';
  const btnDoughnut = document.getElementById('analytics-chart-btn-doughnut');
  const btnBar = document.getElementById('analytics-chart-btn-bar');
  if (btnDoughnut) {
    btnDoughnut.className = analyticsChartType === 'doughnut'
      ? 'px-2.5 py-1 rounded-lg text-xs font-bold bg-white text-emerald-700 shadow-2xs transition flex items-center gap-1'
      : 'px-2.5 py-1 rounded-lg text-xs font-semibold text-slate-500 hover:text-slate-800 transition flex items-center gap-1';
  }
  if (btnBar) {
    btnBar.className = analyticsChartType === 'bar'
      ? 'px-2.5 py-1 rounded-lg text-xs font-bold bg-white text-emerald-700 shadow-2xs transition flex items-center gap-1'
      : 'px-2.5 py-1 rounded-lg text-xs font-semibold text-slate-500 hover:text-slate-800 transition flex items-center gap-1';
  }
  renderAnalyticsTab();
};

window.onClickTopAnalyticsCategory = function() {
  if (!lastAnalyticsTopCategory) return;
  filterTransactionsByCategory(lastAnalyticsTopCategory, {
    type: analyticsFilterType,
    status: analyticsFilterStatus,
    fromAnalytics: true
  });
};

function renderAnalyticsTab() {
  if (!dbState) return;
  const tabEl = document.getElementById('tab-analytics');
  if (!tabEl) return;

  ensureDashboardConfigSetup();
  const cfg = getDashboardConfig();
  const widgets = cfg.widgets || DEFAULT_DASHBOARD_CONFIG.widgets;

  // Sincroniza visibilidade dos blocos configuráveis
  const toggleWidget = (elId, visible) => {
    const el = document.getElementById(elId);
    if (!el) return;
    if (visible) el.classList.remove('hidden');
    else el.classList.add('hidden');
  };
  toggleWidget('analytics-widget-receita-despesa', widgets.receitaDespesa !== false);
  toggleWidget('analytics-widget-victor-rafa', widgets.victorVsRafa !== false);
  toggleWidget('analytics-widget-categorias', widgets.categorias !== false);
  toggleWidget('analytics-kpis-row', widgets.categorias !== false);
  toggleWidget('analytics-widget-responsaveis', widgets.responsaveis !== false);
  toggleWidget('analytics-widget-forma-pagamento', widgets.formaPagamento !== false);

  // Sincroniza estado visual dos botões de modo e estilo de gráfico
  ['categorias', 'receita_despesa', 'victor_rafa', 'forma_pagamento'].forEach((m) => {
    const btn = document.getElementById(`analytics-mode-${m}`);
    if (!btn) return;
    btn.className = m === analyticsViewMode
      ? 'px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 text-white shadow-xs transition whitespace-nowrap'
      : 'px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900 transition whitespace-nowrap';
  });
  const btnD = document.getElementById('analytics-chart-btn-doughnut');
  const btnB = document.getElementById('analytics-chart-btn-bar');
  if (btnD) {
    btnD.className = analyticsChartType === 'doughnut'
      ? 'px-2.5 py-1 rounded-lg text-xs font-bold bg-white text-emerald-700 shadow-2xs transition flex items-center gap-1'
      : 'px-2.5 py-1 rounded-lg text-xs font-semibold text-slate-500 hover:text-slate-800 transition flex items-center gap-1';
  }
  if (btnB) {
    btnB.className = analyticsChartType === 'bar'
      ? 'px-2.5 py-1 rounded-lg text-xs font-bold bg-white text-emerald-700 shadow-2xs transition flex items-center gap-1'
      : 'px-2.5 py-1 rounded-lg text-xs font-semibold text-slate-500 hover:text-slate-800 transition flex items-center gap-1';
  }

  const monthObj = MONTHS_LIST.find((m) => m.id === currentMonth);
  const monthLabelEl = document.getElementById('analytics-month-label');
  if (monthLabelEl) monthLabelEl.textContent = monthObj ? monthObj.label : currentMonth;

  const pausedCardIds = getPausedCardIds();
  const allMonthOperationalTxs = (dbState.transactions || []).filter((tx) => tx.mes === currentMonth && !isPausedCardTransaction(tx, pausedCardIds));

  // Renderiza Widgets Receita x Despesa e Victor x Rafaela
  if (widgets.receitaDespesa !== false) {
    renderReceitaDespesaWidget(allMonthOperationalTxs, analyticsFilterStatus);
  }
  if (widgets.victorVsRafa !== false) {
    renderVictorVsRafaWidget(allMonthOperationalTxs, analyticsFilterStatus, cfg);
  }

  let txs = [...allMonthOperationalTxs];

  // Filtro de Tipo
  if (analyticsFilterType === 'despesa') {
    txs = txs.filter((tx) => tx.tipo === 'despesa');
  } else if (analyticsFilterType === 'receita') {
    txs = txs.filter((tx) => tx.tipo === 'receita' || (tx.tipo === 'terceiros' && tx.terceiroModo === 'somar_receita'));
  }

  // Filtro de Status
  txs = filterTransactionsByStatusFilterHelper(txs, analyticsFilterStatus);

  // Filtro de Responsável
  if (analyticsFilterResp !== 'all') {
    txs = txs.filter((tx) => (tx.responsavel || 'Casa') === analyticsFilterResp);
  }

  // Agrupamento exato por categoria, responsável e forma de pagamento
  const groupedMap = {};
  const respTotals = {};
  const paymentTotals = {};
  let grandTotal = 0;

  txs.forEach((tx) => {
    const val = parseFloat(tx.valor) || 0;
    const catName = (tx.categoria || 'Sem Categoria').trim();
    const statusInfo = getTransactionStatusInfo(tx);
    const resp = tx.responsavel || 'Casa';
    const linkedCardId = getLinkedCardId(tx);
    const payKey = linkedCardId || tx.formaPagamento || 'pix';

    grandTotal += val;
    respTotals[resp] = (respTotals[resp] || 0) + val;
    paymentTotals[payKey] = (paymentTotals[payKey] || 0) + val;

    if (!groupedMap[catName]) {
      groupedMap[catName] = {
        name: catName,
        total: 0,
        count: 0,
        paidCount: 0,
        pendingCount: 0,
        meta: getCategoryMeta(catName)
      };
    }
    groupedMap[catName].total += val;
    groupedMap[catName].count += 1;
    if (statusInfo.statusKey === 'pago') groupedMap[catName].paidCount += 1;
    else groupedMap[catName].pendingCount += 1;
  });

  const sortedCategories = Object.values(groupedMap).sort((a, b) => b.total - a.total);
  lastAnalyticsTopCategory = sortedCategories.length > 0 ? sortedCategories[0].name : null;

  // Atualiza os 4 KPIs
  const totalLabelMap = {
    despesa: 'Total de Despesas',
    receita: 'Total de Receitas',
    all: 'Total Movimentado'
  };
  const kpiTotalLabel = document.getElementById('analytics-kpi-total-label');
  const kpiTotalEl = document.getElementById('analytics-kpi-total');
  const kpiTotalSub = document.getElementById('analytics-kpi-total-sub');
  const kpiTopName = document.getElementById('analytics-kpi-top-name');
  const kpiTopSub = document.getElementById('analytics-kpi-top-sub');
  const kpiCatCount = document.getElementById('analytics-kpi-cat-count');
  const kpiTxCount = document.getElementById('analytics-kpi-tx-count');
  const kpiAvg = document.getElementById('analytics-kpi-avg');

  if (kpiTotalLabel) kpiTotalLabel.textContent = totalLabelMap[analyticsFilterType] || 'Total no Mês';
  if (kpiTotalEl) kpiTotalEl.textContent = formatBRL(grandTotal);
  if (kpiTotalSub) kpiTotalSub.textContent = monthObj ? monthObj.label : currentMonth;

  if (sortedCategories.length > 0) {
    const top = sortedCategories[0];
    const topPct = grandTotal > 0 ? ((top.total / grandTotal) * 100).toFixed(1) : '0.0';
    if (kpiTopName) kpiTopName.textContent = `${top.meta.icon || '🏷️'} ${top.name}`;
    if (kpiTopSub) kpiTopSub.textContent = `${formatBRL(top.total)} (${topPct}%) • Ver extrato →`;
  } else {
    if (kpiTopName) kpiTopName.textContent = '—';
    if (kpiTopSub) kpiTopSub.textContent = 'Sem movimentações no filtro';
  }

  if (kpiCatCount) kpiCatCount.textContent = String(sortedCategories.length);
  if (kpiTxCount) kpiTxCount.textContent = String(txs.length);
  const avgPerCat = sortedCategories.length > 0 ? (grandTotal / sortedCategories.length) : 0;
  if (kpiAvg) kpiAvg.textContent = `Média: ${formatBRL(avgPerCat)} / categoria`;

  // Renderiza o Gráfico Principal Interativo conforme o modo selecionado
  const canvas = document.getElementById('analytics-category-chart');
  const emptyEl = document.getElementById('analytics-chart-empty');
  const mainChartTitle = document.getElementById('analytics-main-chart-title');
  const mainChartSub = document.getElementById('analytics-main-chart-sub');

  const builtMain = buildDashboardChartData(analyticsViewMode, txs, allMonthOperationalTxs, {
    ...cfg,
    statusOverride: analyticsFilterStatus
  });
  if (mainChartTitle) mainChartTitle.textContent = builtMain.title;
  if (mainChartSub) mainChartSub.textContent = builtMain.subtitle;

  if (analyticsChartInstance) {
    analyticsChartInstance.destroy();
    analyticsChartInstance = null;
  }

  if (canvas && widgets.categorias !== false) {
    const chartItems = builtMain.items || [];
    const chartTotal = chartItems.reduce((acc, i) => acc + (i.value || 0), 0);

    if (chartItems.length === 0) {
      if (emptyEl) emptyEl.classList.remove('hidden');
      canvas.style.display = 'none';
    } else {
      if (emptyEl) emptyEl.classList.add('hidden');
      canvas.style.display = 'block';

      const chartLabels = chartItems.map((i) => i.label);
      const chartData = chartItems.map((i) => i.value);
      const chartColors = chartItems.map((i) => i.color);

      const handleSelectIndex = (idx) => {
        if (idx === undefined || idx === null || idx < 0 || idx >= chartItems.length) return;
        const action = chartItems[idx].action;
        if (!action) return;
        if (action.kind === 'category') {
          filterTransactionsByCategory(action.value, {
            type: analyticsFilterType,
            status: analyticsFilterStatus,
            fromAnalytics: true
          });
        } else if (action.kind === 'receita') {
          filterTransactionsByKPI('receitas');
        } else if (action.kind === 'despesa') {
          activeBudgetRoleFilter = null;
          switchTab('transactions');
          const typeSel = document.getElementById('filter-type');
          if (typeSel) typeSel.value = 'despesa';
          renderTransactionsTab();
          showToast('Filtrando extrato por: Despesas', 'info');
        } else if (action.kind === 'person') {
          filterTransactionsByPerson(action.value, action.by);
        } else if (action.kind === 'payment') {
          filterTransactionsByPaymentMethod(action.value);
        }
      };

      const isBar = analyticsChartType === 'bar';

      analyticsChartInstance = new Chart(canvas, {
        type: isBar ? 'bar' : 'doughnut',
        data: {
          labels: chartLabels,
          datasets: [{
            label: builtMain.title,
            data: chartData,
            backgroundColor: chartColors,
            borderWidth: isBar ? 0 : 2,
            borderColor: '#ffffff',
            borderRadius: isBar ? 8 : 0,
            hoverOffset: isBar ? 0 : 10
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          indexAxis: isBar ? 'y' : 'x',
          onHover: (event, elements) => {
            const target = event?.native?.target;
            if (target) {
              target.style.cursor = elements && elements.length > 0 ? 'pointer' : 'default';
            }
          },
          onClick: (_event, elements) => {
            if (elements && elements.length > 0) {
              handleSelectIndex(elements[0].index);
            }
          },
          scales: isBar ? {
            x: {
              grid: { color: '#f1f5f9' },
              ticks: {
                font: { size: 10, family: 'Inter' },
                callback: (val) => `R$ ${val}`
              }
            },
            y: {
              grid: { display: false },
              ticks: { font: { size: 11, family: 'Inter' } }
            }
          } : undefined,
          plugins: {
            legend: {
              display: !isBar,
              position: 'bottom',
              onHover: (event) => {
                const target = event?.native?.target;
                if (target) target.style.cursor = 'pointer';
              },
              onClick: (_event, legendItem) => {
                handleSelectIndex(legendItem.index);
              },
              labels: {
                boxWidth: 12,
                font: { size: 11, family: 'Inter' },
                padding: 10
              }
            },
            tooltip: {
              callbacks: {
                label: (ctx) => {
                  const val = ctx.raw || 0;
                  const pct = chartTotal > 0 ? ((val / chartTotal) * 100).toFixed(1) : '0.0';
                  return ` ${ctx.label}: ${formatBRL(val)} (${pct}%) — Clique p/ extrato`;
                }
              }
            }
          },
          cutout: isBar ? undefined : '62%'
        }
      });
    }
  }

  // Renderiza o Ranking Clicável de Categorias
  const listContainer = document.getElementById('analytics-categories-list');
  const searchQuery = (document.getElementById('analytics-cat-search')?.value || '').trim().toLowerCase();

  if (listContainer) {
    const visibleCategories = searchQuery
      ? sortedCategories.filter((c) => c.name.toLowerCase().includes(searchQuery))
      : sortedCategories;

    if (visibleCategories.length === 0) {
      listContainer.innerHTML = `
        <div class="p-8 text-center text-slate-400 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
          <i class="fa-solid fa-folder-open text-2xl mb-2 opacity-50"></i>
          <p class="text-xs font-semibold text-slate-600">Nenhuma categoria encontrada para este filtro.</p>
        </div>
      `;
    } else {
      listContainer.innerHTML = visibleCategories.map((cat, idx) => {
        const pct = grandTotal > 0 ? ((cat.total / grandTotal) * 100) : 0;
        const pctStr = pct.toFixed(1);
        const barWidth = Math.max(pct, 2);
        const color = cat.meta.color || '#10b981';

        return `
          <div data-cat-name="${escapeHTML(cat.name)}"
               onclick="filterTransactionsByCategory(this.dataset.catName, { type: '${analyticsFilterType}', status: '${analyticsFilterStatus}', fromAnalytics: true })"
               class="p-3.5 rounded-2xl bg-slate-50/90 hover:bg-emerald-50/70 border border-slate-200/80 hover:border-emerald-400 transition-all cursor-pointer group active:scale-[0.99]">
            <div class="flex items-center justify-between gap-3 mb-2">
              <div class="flex items-center gap-2.5 min-w-0">
                <span class="w-6 h-6 rounded-lg bg-white border border-slate-200 text-[11px] font-bold text-slate-500 flex items-center justify-center shrink-0">
                  ${idx + 1}º
                </span>
                <span class="w-3 h-3 rounded-full shrink-0 shadow-2xs" style="background-color: ${escapeHTML(color)}"></span>
                <span class="text-base leading-none shrink-0">${escapeHTML(cat.meta.icon || '🏷️')}</span>
                <div class="min-w-0">
                  <p class="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-emerald-800 truncate transition">${escapeHTML(cat.name)}</p>
                  <div class="flex items-center gap-1.5 text-[10px] text-slate-500 flex-wrap">
                    <span>${cat.count} ${cat.count === 1 ? 'lançamento' : 'lançamentos'}</span>
                    ${cat.paidCount > 0 ? `<span>•</span><span class="text-emerald-600 font-semibold">${cat.paidCount} pago${cat.paidCount > 1 ? 's' : ''}</span>` : ''}
                    ${cat.pendingCount > 0 ? `<span>•</span><span class="text-amber-600 font-semibold">${cat.pendingCount} pend.</span>` : ''}
                  </div>
                </div>
              </div>

              <div class="text-right shrink-0">
                <p class="text-xs sm:text-sm font-extrabold font-display text-slate-900">${formatBRL(cat.total)}</p>
                <div class="flex items-center justify-end gap-1.5 text-[11px]">
                  <span class="font-bold text-slate-500">${pctStr}%</span>
                  <span class="text-emerald-600 font-bold opacity-80 group-hover:opacity-100 inline-flex items-center gap-0.5">
                    <span class="hidden sm:inline">Ver extrato</span>
                    <i class="fa-solid fa-arrow-right text-[9px] group-hover:translate-x-0.5 transition"></i>
                  </span>
                </div>
              </div>
            </div>

            <div class="w-full h-2 bg-slate-200/80 rounded-full overflow-hidden">
              <div class="h-full rounded-full transition-all duration-500" style="width: ${barWidth}%; background-color: ${escapeHTML(color)};"></div>
            </div>
          </div>
        `;
      }).join('');
    }
  }

  // Renderiza Distribuição por Responsável (Clicável)
  const respContainer = document.getElementById('analytics-resp-breakdown');
  if (respContainer) {
    const respEmojis = { Casa: '🏡', Victor: '🧔', Rafaela: '👩', Gatos: '🐾', Terceiros: '🤝' };
    const respEntries = Object.entries(respTotals).sort((a, b) => b[1] - a[1]);

    if (respEntries.length === 0) {
      respContainer.innerHTML = `<div class="col-span-full text-center text-xs text-slate-400 py-3">Sem dados para o filtro selecionado.</div>`;
    } else {
      respContainer.innerHTML = respEntries.map(([resp, total]) => {
        const pct = grandTotal > 0 ? ((total / grandTotal) * 100).toFixed(1) : '0.0';
        return `
          <div data-person="${escapeHTML(resp)}" onclick="filterTransactionsByPerson(this.dataset.person, 'responsavel')" class="p-3.5 rounded-2xl bg-slate-50 hover:bg-emerald-50/70 border border-slate-200/80 hover:border-emerald-300 cursor-pointer transition group">
            <div class="flex items-center justify-between text-xs font-bold text-slate-700 mb-1">
              <span class="group-hover:text-emerald-800">${respEmojis[resp] || '📌'} ${escapeHTML(resp)}</span>
              <span class="text-[11px] text-emerald-700">${pct}%</span>
            </div>
            <p class="text-sm sm:text-base font-extrabold font-display text-slate-900">${formatBRL(total)}</p>
          </div>
        `;
      }).join('');
    }
  }

  // Renderiza Distribuição por Forma de Pagamento (Clicável)
  const payContainer = document.getElementById('analytics-payment-breakdown');
  if (payContainer) {
    const cardMap = {};
    (dbState.cards || []).forEach((c) => { cardMap[c.id] = c; });
    const payEntries = Object.entries(paymentTotals).sort((a, b) => b[1] - a[1]);

    if (payEntries.length === 0) {
      payContainer.innerHTML = `<div class="col-span-full text-center text-xs text-slate-400 py-3">Sem dados para o filtro selecionado.</div>`;
    } else {
      payContainer.innerHTML = payEntries.map(([payKey, total]) => {
        const pct = grandTotal > 0 ? ((total / grandTotal) * 100).toFixed(1) : '0.0';
        const label = payKey === 'pix'
          ? '⚡ Pix'
          : (payKey === 'dinheiro' ? '💵 Débito' : `💳 ${cardMap[payKey]?.nome || 'Cartão'}`);
        return `
          <div data-pay="${escapeHTML(payKey)}" onclick="filterTransactionsByPaymentMethod(this.dataset.pay)" class="p-3.5 rounded-2xl bg-slate-50 hover:bg-indigo-50/70 border border-slate-200/80 hover:border-indigo-300 cursor-pointer transition group">
            <div class="flex items-center justify-between text-xs font-bold text-slate-700 mb-1 gap-1">
              <span class="truncate group-hover:text-indigo-800">${escapeHTML(label)}</span>
              <span class="text-[11px] text-indigo-700 shrink-0">${pct}%</span>
            </div>
            <p class="text-sm sm:text-base font-extrabold font-display text-slate-900">${formatBRL(total)}</p>
          </div>
        `;
      }).join('');
    }
  }
}

// ============================================================
// 6.6 MODAL EDITOR DE CATEGORIAS (RENOMEAR, CRIAR, EXCLUIR)
// ============================================================

window.openCategoriesModal = function() {
  ensureCategoriesSetup();
  pendingDeleteCategoryId = null;
  const confirmBox = document.getElementById('cat-delete-confirm-box');
  if (confirmBox) confirmBox.classList.add('hidden');
  const searchInput = document.getElementById('cat-editor-search');
  if (searchInput) searchInput.value = '';

  renderCategoriesEditorList();
  const modal = document.getElementById('modal-categories');
  if (modal) modal.classList.remove('hidden');
};

window.closeCategoriesModal = function() {
  pendingDeleteCategoryId = null;
  const modal = document.getElementById('modal-categories');
  if (modal) modal.classList.add('hidden');
};

function renderCategoriesEditorList() {
  const container = document.getElementById('categories-editor-list');
  const totalLabel = document.getElementById('cat-editor-total-label');
  if (!container) return;

  const cats = getAllCategories();
  const usageCounts = getCategoryUsageCounts();

  if (totalLabel) {
    totalLabel.textContent = `${cats.length} categoria(s) cadastrada(s)`;
  }

  container.innerHTML = cats.map((cat) => {
    const count = usageCounts[(cat.name || '').trim().toLowerCase()] || 0;
    const isSystemEmergency = cat.role === 'emergency';
    return `
      <div class="cat-editor-row flex items-center gap-2 p-2.5 rounded-2xl bg-slate-50 hover:bg-white border border-slate-200/90 hover:border-indigo-200 transition" data-cat-id="${escapeHTML(cat.id)}" data-original-name="${escapeHTML(cat.name)}">
        <input type="color" value="${escapeHTML(cat.color || '#64748b')}" class="cat-input-color w-8 h-8 p-0.5 rounded-lg border border-slate-200 bg-white cursor-pointer shrink-0" title="Cor da categoria">
        <input type="text" value="${escapeHTML(cat.icon || '🏷️')}" maxlength="4" class="cat-input-icon w-11 py-1.5 px-1 text-center text-sm bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 shrink-0" title="Emoji / Ícone">
        <input type="text" value="${escapeHTML(cat.name)}" placeholder="Nome da categoria" class="cat-input-name flex-1 min-w-0 py-1.5 px-3 text-xs sm:text-sm font-semibold text-slate-800 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500">
        <span class="hidden sm:inline-flex items-center px-2 py-1 rounded-lg text-[10px] font-bold ${count > 0 ? 'bg-indigo-50 text-indigo-700 border border-indigo-100' : 'bg-slate-100 text-slate-400'} whitespace-nowrap shrink-0" title="Quantidade de lançamentos e contas usando esta categoria">
          ${count} uso${count === 1 ? '' : 's'}
        </span>
        ${isSystemEmergency ? `
          <span class="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0" title="Categoria principal da Reserva de Emergência (pode renomear livremente)">
            <i class="fa-solid fa-shield-halved text-xs"></i>
          </span>
        ` : `
          <button type="button" onclick="requestDeleteCategory('${escapeHTML(cat.id)}')" class="w-8 h-8 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 flex items-center justify-center transition shrink-0" title="Excluir categoria">
            <i class="fa-solid fa-trash text-xs"></i>
          </button>
        `}
      </div>
    `;
  }).join('');
}

window.filterCategoriesEditorRows = function() {
  const q = (document.getElementById('cat-editor-search')?.value || '').trim().toLowerCase();
  const rows = document.querySelectorAll('#categories-editor-list .cat-editor-row');
  rows.forEach((row) => {
    const currentName = (row.querySelector('.cat-input-name')?.value || '').toLowerCase();
    const origName = (row.getAttribute('data-original-name') || '').toLowerCase();
    if (!q || currentName.includes(q) || origName.includes(q)) {
      row.classList.remove('hidden');
    } else {
      row.classList.add('hidden');
    }
  });
};

window.handleAddCategory = function(e) {
  if (e && e.preventDefault) e.preventDefault();
  ensureCategoriesSetup();

  const nameInput = document.getElementById('new-cat-name');
  const iconInput = document.getElementById('new-cat-icon');
  const colorInput = document.getElementById('new-cat-color');

  const name = (nameInput?.value || '').trim();
  const icon = (iconInput?.value || '🏷️').trim() || '🏷️';
  const color = colorInput?.value || '#10b981';

  if (!name) {
    showToast('Digite um nome para a nova categoria!', 'warning');
    return;
  }

  const alreadyExists = dbState.categories.some((c) => c.name.trim().toLowerCase() === name.toLowerCase());
  if (alreadyExists) {
    showToast(`Já existe uma categoria chamada "${name}".`, 'warning');
    return;
  }

  dbState.categories.push({
    id: `cat_custom_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    name,
    icon,
    color,
    role: null
  });

  if (nameInput) nameInput.value = '';
  saveDatabase(currentUser);
  renderCategoriesEditorList();
  showToast(`Categoria "${name}" criada com sucesso!`, 'success');
};

window.handleSaveAllCategories = function() {
  ensureCategoriesSetup();
  const rows = Array.from(document.querySelectorAll('#categories-editor-list .cat-editor-row'));
  if (rows.length === 0) return;

  const newNamesSet = new Set();
  const updates = [];

  for (const row of rows) {
    const id = row.getAttribute('data-cat-id');
    const newName = (row.querySelector('.cat-input-name')?.value || '').trim();
    const newIcon = (row.querySelector('.cat-input-icon')?.value || '🏷️').trim() || '🏷️';
    const newColor = row.querySelector('.cat-input-color')?.value || '#64748b';

    if (!newName) {
      showToast('Nenhuma categoria pode ficar com o nome em branco.', 'error');
      row.querySelector('.cat-input-name')?.focus();
      return;
    }

    const lower = newName.toLowerCase();
    if (newNamesSet.has(lower)) {
      showToast(`Nome duplicado encontrado: "${newName}". Use nomes diferentes para cada categoria.`, 'error');
      row.querySelector('.cat-input-name')?.focus();
      return;
    }
    newNamesSet.add(lower);

    updates.push({ id, newName, newIcon, newColor });
  }

  // Mapa atômico oldNameLower -> newName para suportar até trocas cruzadas entre categorias
  const renameMap = {};
  let renamedCount = 0;

  updates.forEach(({ id, newName, newIcon, newColor }) => {
    const cat = dbState.categories.find((c) => c.id === id);
    if (!cat) return;
    const oldName = (cat.name || '').trim();
    if (oldName !== newName) {
      renameMap[oldName.toLowerCase()] = newName;
      renamedCount++;
    }
    cat.name = newName;
    cat.icon = newIcon;
    cat.color = newColor;
  });

  let updatedItemsCount = 0;
  if (Object.keys(renameMap).length > 0) {
    // Atualiza todas as transações de todos os meses
    (dbState.transactions || []).forEach((tx) => {
      const key = (tx.categoria || '').trim().toLowerCase();
      if (renameMap[key]) {
        tx.categoria = renameMap[key];
        updatedItemsCount++;
      }
    });

    // Atualiza todas as contas recorrentes e seus overrides mensais
    (dbState.recurringBills || []).forEach((bill) => {
      const key = (bill.categoria || '').trim().toLowerCase();
      if (renameMap[key]) {
        bill.categoria = renameMap[key];
        updatedItemsCount++;
      }
      if (bill.monthlyOverrides) {
        Object.values(bill.monthlyOverrides).forEach((ov) => {
          if (ov && ov.categoria) {
            const ovKey = ov.categoria.trim().toLowerCase();
            if (renameMap[ovKey]) {
              ov.categoria = renameMap[ovKey];
            }
          }
        });
      }
    });

    // Atualiza também as categorias vinculadas nos Tetos Mensais de Gastos
    if (Array.isArray(dbState.budgetItems)) {
      dbState.budgetItems.forEach((bItem) => {
        if (Array.isArray(bItem.categories)) {
          bItem.categories = Array.from(new Set(
            bItem.categories.map((c) => {
              const k = (c || '').trim().toLowerCase();
              return renameMap[k] || c;
            })
          ));
        }
      });
    }

    // Se o Extrato estiver filtrado por uma categoria renomeada, atualiza o filtro também
    const filterCatEl = document.getElementById('filter-category');
    if (filterCatEl && filterCatEl.value && filterCatEl.value !== 'all') {
      const mapped = renameMap[filterCatEl.value.trim().toLowerCase()];
      if (mapped) {
        updateCategoryDropdowns();
        filterCatEl.value = mapped;
      }
    }
  }

  saveDatabase(currentUser);
  closeCategoriesModal();

  if (renamedCount > 0) {
    showToast(`${renamedCount} categoria(s) renomeada(s) e ${updatedItemsCount} lançamento(s) atualizado(s)!`, 'success');
  } else {
    showToast('Alterações das categorias salvas com sucesso!', 'success');
  }
};

window.requestDeleteCategory = function(catId) {
  ensureCategoriesSetup();
  if (dbState.categories.length <= 1) {
    showToast('Você precisa manter pelo menos 1 categoria cadastrada.', 'warning');
    return;
  }

  const cat = dbState.categories.find((c) => c.id === catId);
  if (!cat) return;

  pendingDeleteCategoryId = catId;
  const usageCounts = getCategoryUsageCounts();
  const count = usageCounts[(cat.name || '').trim().toLowerCase()] || 0;

  const box = document.getElementById('cat-delete-confirm-box');
  const targetNameEl = document.getElementById('cat-delete-target-name');
  const usageMsgEl = document.getElementById('cat-delete-usage-msg');
  const reassignGroup = document.getElementById('cat-delete-reassign-group');
  const reassignSelect = document.getElementById('cat-delete-reassign-select');

  if (targetNameEl) targetNameEl.textContent = cat.name;
  if (usageMsgEl) {
    usageMsgEl.textContent = count > 0
      ? `Esta categoria está sendo usada em ${count} lançamento(s)/conta(s). Escolha para qual categoria movê-los:`
      : 'Nenhum lançamento utiliza esta categoria. Ela será removida imediatamente.';
  }

  if (reassignGroup && reassignSelect) {
    if (count > 0) {
      const others = dbState.categories.filter((c) => c.id !== catId);
      const defaultOther = others.find((c) => c.role === 'outros') || others[0];
      reassignSelect.innerHTML = others
        .map((c) => `<option value="${escapeHTML(c.name)}" ${defaultOther && c.id === defaultOther.id ? 'selected' : ''}>${escapeHTML(c.icon || '🏷️')} ${escapeHTML(c.name)}</option>`)
        .join('');
      reassignGroup.classList.remove('hidden');
    } else {
      reassignGroup.classList.add('hidden');
    }
  }

  if (box) box.classList.remove('hidden');
};

window.cancelDeleteCategory = function() {
  pendingDeleteCategoryId = null;
  const box = document.getElementById('cat-delete-confirm-box');
  if (box) box.classList.add('hidden');
};

window.confirmDeleteCategory = function() {
  if (!pendingDeleteCategoryId) return;
  const cat = dbState.categories.find((c) => c.id === pendingDeleteCategoryId);
  if (!cat) return;

  const oldLower = (cat.name || '').trim().toLowerCase();
  const reassignSelect = document.getElementById('cat-delete-reassign-select');
  const fallbackCat = dbState.categories.find((c) => c.id !== cat.id && c.role === 'outros')
    || dbState.categories.find((c) => c.id !== cat.id);
  const targetCategory = (reassignSelect && reassignSelect.value) || (fallbackCat ? fallbackCat.name : 'Outros');

  // Move lançamentos e contas recorrentes para a categoria escolhida
  (dbState.transactions || []).forEach((tx) => {
    if ((tx.categoria || '').trim().toLowerCase() === oldLower) {
      tx.categoria = targetCategory;
    }
  });
  (dbState.recurringBills || []).forEach((bill) => {
    if ((bill.categoria || '').trim().toLowerCase() === oldLower) {
      bill.categoria = targetCategory;
    }
    if (bill.monthlyOverrides) {
      Object.values(bill.monthlyOverrides).forEach((ov) => {
        if (ov && (ov.categoria || '').trim().toLowerCase() === oldLower) {
          ov.categoria = targetCategory;
        }
      });
    }
  });

  // Atualiza também os Tetos Mensais que referenciavam a categoria excluída
  if (Array.isArray(dbState.budgetItems)) {
    dbState.budgetItems.forEach((bItem) => {
      if (Array.isArray(bItem.categories)) {
        bItem.categories = Array.from(new Set(
          bItem.categories.map((c) => ((c || '').trim().toLowerCase() === oldLower ? targetCategory : c))
        ));
      }
    });
  }

  dbState.categories = dbState.categories.filter((c) => c.id !== pendingDeleteCategoryId);
  pendingDeleteCategoryId = null;

  const box = document.getElementById('cat-delete-confirm-box');
  if (box) box.classList.add('hidden');

  saveDatabase(currentUser);
  renderCategoriesEditorList();
  showToast(`Categoria "${cat.name}" excluída com sucesso!`, 'info');
};

window.resetDefaultCategories = function() {
  if (!confirm('Deseja restaurar a lista padrão de categorias (ícones, cores e nomes originais)? Suas categorias personalizadas ainda em uso serão mantidas automaticamente.')) {
    return;
  }
  dbState.categories = JSON.parse(JSON.stringify(DEFAULT_CATEGORIES));
  ensureCategoriesSetup();
  saveDatabase(currentUser);
  renderCategoriesEditorList();
  showToast('Categorias padrão restauradas!', 'info');
};

function renderRecentDashboardTransactions(monthTxs) {
  const container = document.getElementById('dashboard-recent-transactions');
  if (!container) return;

  const sorted = [...monthTxs].sort((a, b) => new Date(getTransactionDueDate(b)) - new Date(getTransactionDueDate(a)));
  const recent = sorted.slice(0, 5);

  if (recent.length === 0) {
    container.innerHTML = `
      <div class="p-6 text-center text-slate-400 text-xs">
        Nenhum lançamento registrado neste mês.
      </div>
    `;
    return;
  }

  let html = '';
  recent.forEach((tx) => {
    const isDespesa = tx.tipo === 'despesa';
    const isReceita = tx.tipo === 'receita';
    const badgeColor = isReceita ? 'text-emerald-600 bg-emerald-50' : (isDespesa ? 'text-rose-600 bg-rose-50' : 'text-blue-600 bg-blue-50');
    const valColor = isReceita ? 'text-emerald-600' : (isDespesa ? 'text-rose-600' : 'text-blue-600');
    const icon = isReceita ? 'fa-arrow-up' : (isDespesa ? 'fa-arrow-down' : 'fa-handshake');
    const userEmoji = tx.lancadoPor === 'Victor' ? '🧔' : '👩';

    html += `
      <div class="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 transition border border-slate-100">
        <div class="flex items-center gap-3 min-w-0">
          <div class="w-8 h-8 rounded-lg ${badgeColor} flex items-center justify-center text-xs flex-shrink-0">
            <i class="fa-solid ${icon}"></i>
          </div>
          <div class="min-w-0">
            <p class="text-xs font-bold text-slate-800 truncate">${escapeHTML(tx.descricao)}</p>
            <p class="text-[11px] text-slate-400">
              ${formatDateBr(getTransactionDueDate(tx))} • <span class="text-slate-600 font-medium">${tx.categoria}</span>
            </p>
          </div>
        </div>
        <div class="text-right flex-shrink-0 ml-3">
          <p class="text-xs font-bold ${valColor}">${isDespesa ? '-' : '+'}${formatBRL(tx.valor)}</p>
          <p class="text-[10px] text-slate-400">${userEmoji} ${tx.lancadoPor || 'Casal'}</p>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}


// ============================================================
// 7. ABA 2: EXTRATO & LANÇAMENTOS
// ============================================================

function renderTransactionsTab() {
  if (!dbState) return;

  const searchVal = (document.getElementById('filter-search')?.value || '').toLowerCase().trim();
  const typeVal = document.getElementById('filter-type')?.value || 'all';
  const catVal = document.getElementById('filter-category')?.value || 'all';
  const payVal = document.getElementById('filter-payment')?.value || 'all';
  const statusVal = document.getElementById('filter-status')?.value || 'all';

  // Conjuntos de cartões ativos, pausados e totais para filtros precisos
  const activeCardIds = getActiveCardIds();
  const pausedCardIds = getPausedCardIds();
  const allCardIds = getAllCardIds();

  // Filtra lançamentos do mês selecionado
  let filtered = dbState.transactions.filter((tx) => tx.mes === currentMonth);

  // Cartões pausados ficam 100% isolados no Cofre (não cobram no Extrato normal; só aparecem se o filtro "Cartões Pausados" for escolhido)
  if (typeVal === 'cartoes_pausados') {
    filtered = filtered.filter((tx) => isPausedCardTransaction(tx, pausedCardIds));
  } else {
    filtered = filtered.filter((tx) => !isPausedCardTransaction(tx, pausedCardIds));

    // Filtros de Tipo e KPIs
    if (typeVal === 'receita') {
      filtered = filtered.filter((tx) =>
        (tx.tipo === 'receita' && tx.categoria !== 'Terceiros / Empréstimos') ||
        (tx.tipo === 'terceiros' && tx.terceiroModo === 'somar_receita')
      );
    } else if (typeVal === 'contas_fixas') {
      filtered = filtered.filter((tx) =>
        tx.tipo === 'despesa' &&
        !getLinkedCardId(tx) &&
        !allCardIds.has(tx.formaPagamento) &&
        tx.categoria !== 'Terceiros / Empréstimos'
      );
    } else if (typeVal === 'cartoes_ativos') {
      filtered = filtered.filter((tx) =>
        (tx.tipo === 'despesa' && activeCardIds.has(getLinkedCardId(tx))) ||
        (tx.tipo === 'terceiros' && tx.terceiroModo === 'abater_cartao' && activeCardIds.has(tx.terceiroCartaoId || getLinkedCardId(tx)))
      );
    } else if (typeVal === 'despesa') {
      filtered = filtered.filter((tx) => tx.tipo === 'despesa');
    } else if (typeVal === 'terceiros') {
      filtered = filtered.filter((tx) => tx.tipo === 'terceiros' || (tx.categoria && tx.categoria.includes('Terceiros')) || tx.responsavel === 'Terceiros');
    }
  }

  if (catVal !== 'all') {
    activeBudgetRoleFilter = null;
    const targetLower = catVal.trim().toLowerCase();
    filtered = filtered.filter((tx) => (tx.categoria || '').trim().toLowerCase() === targetLower);
  } else if (activeBudgetRoleFilter) {
    const budgetItem = getBudgetItems().find(
      (b) => b.id === activeBudgetRoleFilter || b.legacyRole === activeBudgetRoleFilter
    );
    if (budgetItem) {
      const bSettings = getBudgetSettings();
      const allCardIds = new Set((dbState?.cards || []).map((c) => c.id));
      filtered = filtered.filter((tx) => txMatchesBudgetItem(tx, budgetItem) && isTxEligibleForBudgets(tx, bSettings, allCardIds));
    } else {
      const roleKey = activeBudgetRoleFilter;
      filtered = filtered.filter((tx) => {
        if (tx.tipo !== 'despesa') return false;
        const c = tx.categoria || '';
        if (roleKey === 'pets') return categoryHasRole(c, 'pets') || c.includes('Pets') || c.includes('Gatos');
        if (roleKey === 'mercado') return categoryHasRole(c, 'mercado') || c.includes('Mercado');
        if (roleKey === 'delivery') return categoryHasRole(c, 'delivery') || c.includes('Delivery') || c.includes('Fastfood');
        if (roleKey === 'lazer') return categoryHasRole(c, 'lazer') || c.includes('Lazer');
        return true;
      });
    }
  }

  // Banner de Categoria Filtrada no topo do Extrato
  const catBanner = document.getElementById('extrato-active-cat-banner');
  const catBannerDot = document.getElementById('extrato-active-cat-dot');
  const catBannerName = document.getElementById('extrato-active-cat-name');
  if (catBanner) {
    if (catVal !== 'all') {
      const meta = getCategoryMeta(catVal);
      if (catBannerDot) catBannerDot.style.backgroundColor = meta.color || '#10b981';
      if (catBannerName) catBannerName.textContent = `${meta.icon || '🏷️'} ${catVal}`;
      catBanner.classList.remove('hidden');
    } else if (activeBudgetRoleFilter) {
      const budgetItem = getBudgetItems().find(
        (b) => b.id === activeBudgetRoleFilter || b.legacyRole === activeBudgetRoleFilter
      );
      if (budgetItem) {
        if (catBannerDot) catBannerDot.style.backgroundColor = budgetItem.color || '#10b981';
        if (catBannerName) catBannerName.textContent = `${budgetItem.icon || '🎯'} Teto: ${budgetItem.name}`;
      } else {
        if (catBannerDot) catBannerDot.style.backgroundColor = '#10b981';
        if (catBannerName) catBannerName.textContent = `🎯 Teto: ${activeBudgetRoleFilter}`;
      }
      catBanner.classList.remove('hidden');
    } else {
      catBanner.classList.add('hidden');
    }
  }

  if (payVal !== 'all') {
    filtered = filtered.filter((tx) => tx.formaPagamento === payVal || getLinkedCardId(tx) === payVal || (tx.tipo === 'terceiros' && tx.terceiroCartaoId === payVal));
  }

  // Filtro de Status (Pendente, Pago/Recebido, Em Atraso)
  if (statusVal !== 'all') {
    filtered = filtered.filter((tx) => {
      const info = getTransactionStatusInfo(tx);
      if (statusVal === 'pendente') {
        return info.statusKey === 'pendente' || info.statusKey === 'hoje' || info.statusKey === 'proximo';
      }
      if (statusVal === 'atrasado') {
        return info.statusKey === 'atrasado';
      }
      if (statusVal === 'pago') {
        return info.statusKey === 'pago';
      }
      return true;
    });
  }

  if (searchVal) {
    filtered = filtered.filter((tx) => 
      tx.descricao.toLowerCase().includes(searchVal) ||
      (tx.categoria || '').toLowerCase().includes(searchVal) ||
      (tx.responsavel && tx.responsavel.toLowerCase().includes(searchVal)) ||
      (tx.lancadoPor && tx.lancadoPor.toLowerCase().includes(searchVal))
    );
  }

  // Ordenar: Reserva de Emergência sempre primeiro, depois por data de vencimento decrescente
  filtered.sort((a, b) => {
    const aEmg = isEmergencyCategory(a.categoria) ? 0 : 1;
    const bEmg = isEmergencyCategory(b.categoria) ? 0 : 1;
    if (aEmg !== bEmg) return aEmg - bEmg;
    return new Date(getTransactionDueDate(b)) - new Date(getTransactionDueDate(a));
  });

  // Atualizar Contadores & Botão Limpar Filtros
  const countLabel = document.getElementById('transactions-count-label');
  const totalLabel = document.getElementById('transactions-total-label');
  const btnClear = document.getElementById('btn-clear-filters');
  const isAnyFilterActive = typeVal !== 'all' || catVal !== 'all' || !!activeBudgetRoleFilter || payVal !== 'all' || statusVal !== 'all' || searchVal !== '';

  if (btnClear) {
    if (isAnyFilterActive) btnClear.classList.remove('hidden');
    else btnClear.classList.add('hidden');
  }

  const subtotal = filtered.reduce((acc, tx) => {
    const val = parseFloat(tx.valor) || 0;
    if (tx.tipo === 'receita') return acc + val;
    if (tx.tipo === 'despesa') return acc - val;
    if (tx.tipo === 'adiantamento_cartao') return acc + val;
    if (tx.tipo === 'terceiros') {
      if (tx.terceiroModo === 'somar_receita' || tx.terceiroModo === 'abater_cartao') return acc + val;
    }
    return acc;
  }, 0);

  if (countLabel) countLabel.textContent = `${filtered.length} lançamento(s) encontrado(s)`;
  if (totalLabel) totalLabel.textContent = `Subtotal: ${formatBRL(subtotal)}`;

  // Tabela Desktop & Lista Mobile
  const tbody = document.getElementById('transactions-table-body');
  const mobileList = document.getElementById('transactions-mobile-list');
  const emptyState = document.getElementById('transactions-empty-state');

  if (filtered.length === 0) {
    if (tbody) tbody.innerHTML = '';
    if (mobileList) mobileList.innerHTML = '';
    if (emptyState) emptyState.classList.remove('hidden');
    return;
  }

  if (emptyState) emptyState.classList.add('hidden');

  // Mapeamento de cartões para exibição de nome amigável
  const cardMap = {};
  (dbState.cards || []).forEach((c) => { cardMap[c.id] = c.nome; });

  let tableHtml = '';
  let mobileHtml = '';

  filtered.forEach((tx) => {
    const isDespesa = tx.tipo === 'despesa';
    const isReceita = tx.tipo === 'receita';
    const isTerceiro = tx.tipo === 'terceiros';
    const isAdiantamento = tx.tipo === 'adiantamento_cartao';
    const valColor = isReceita || (isTerceiro && tx.terceiroModo === 'somar_receita')
      ? 'text-emerald-600'
      : (isAdiantamento ? 'text-teal-600' : (isDespesa ? 'text-rose-600' : (isTerceiro && tx.terceiroModo === 'abater_cartao' ? 'text-indigo-600' : 'text-blue-600')));
    const paymentLabel = formatPaymentMethodName(tx.formaPagamento, cardMap);
    const userEmoji = tx.lancadoPor === 'Victor' ? '🧔' : '👩';
    const dueDateStr = getTransactionDueDate(tx);

    // Badge de parcela se houver (somente parcelados)
    const installmentBadge = tx.parcelasTotal > 1 
      ? `<span class="bg-indigo-50 text-indigo-700 text-[10px] font-bold px-1.5 py-0.5 rounded ml-1 border border-indigo-200">${tx.parcelaAtual}/${tx.parcelasTotal}</span>` 
      : '';

    // Badge de valor recorrente (separado de parcelados)
    let recurringBadge = '';
    if (tx.recorrente || tx.recorrenciaId) {
      const ateObj = tx.recorrenciaAte ? buildMonthObject(tx.recorrenciaAte) : null;
      const ateShort = ateObj ? ` até ${ateObj.short}` : '';
      recurringBadge = `<span class="bg-teal-50 text-teal-700 text-[10px] font-bold px-1.5 py-0.5 rounded ml-1 border border-teal-200 inline-flex items-center gap-0.5" title="Valor recorrente${ateShort}"><i class="fa-solid fa-arrows-rotate text-[9px]"></i> Recorrente${ateShort}</span>`;
    }

    // Badge de Cartão Pausado no Cofre (quando visualizado via filtro específico)
    const pausedCardBadge = isPausedCardTransaction(tx, pausedCardIds)
      ? `<span class="bg-amber-100 text-amber-800 text-[10px] font-bold px-1.5 py-0.5 rounded ml-1 border border-amber-300">🔒 Pausado no Cofre</span>`
      : '';

    // Badge de modo de cálculo em Terceiros
    let terceiroBadge = '';
    if (isTerceiro) {
      if (tx.terceiroModo === 'somar_receita') {
        terceiroBadge = `<span class="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-1.5 py-0.5 rounded ml-1 border border-emerald-200">+ Receita Líquida</span>`;
      } else if (tx.terceiroModo === 'abater_cartao') {
        const cName = cardMap[tx.terceiroCartaoId] || 'Cartão';
        terceiroBadge = `<span class="bg-indigo-50 text-indigo-700 text-[10px] font-bold px-1.5 py-0.5 rounded ml-1 border border-indigo-200">Abate ${escapeHTML(cName)}</span>`;
      } else {
        terceiroBadge = `<span class="bg-slate-100 text-slate-600 text-[10px] font-semibold px-1.5 py-0.5 rounded ml-1 border border-slate-200">Isolado</span>`;
      }
    }

    // Badge de Adiantamento de Fatura (saída na origem ou crédito no destino)
    let adiantamentoBadge = '';
    if (isAdiantamento) {
      const cName = cardMap[tx.adiantamentoCartaoId] || 'Cartão';
      const srcObj = tx.adiantamentoMesOrigem ? buildMonthObject(tx.adiantamentoMesOrigem) : null;
      adiantamentoBadge = `<span class="bg-teal-50 text-teal-700 text-[10px] font-bold px-1.5 py-0.5 rounded ml-1 border border-teal-200 inline-flex items-center gap-0.5"><i class="fa-solid fa-forward-fast text-[9px]"></i> Abate ${escapeHTML(cName)}${srcObj ? ` (sobra ${srcObj.short})` : ''}</span>`;
    } else if (tx.adiantamentoRole === 'origem') {
      const dstObj = tx.adiantamentoMesDestino ? buildMonthObject(tx.adiantamentoMesDestino) : null;
      adiantamentoBadge = `<span class="bg-teal-50 text-teal-700 text-[10px] font-bold px-1.5 py-0.5 rounded ml-1 border border-teal-200 inline-flex items-center gap-0.5"><i class="fa-solid fa-forward-fast text-[9px]"></i> Adiantamento${dstObj ? ` → ${dstObj.short}` : ''}</span>`;
    }

    // Botão interativo de data de vencimento (1 clique para alterar)
    const dueDateBtnDesktop = `
      <button type="button" onclick="openQuickDueDateModal('${tx.id}')" 
        class="group inline-flex items-center gap-1.5 px-2 py-1 rounded-lg font-mono text-xs text-slate-600 hover:text-emerald-700 hover:bg-emerald-50 border border-transparent hover:border-emerald-200 transition cursor-pointer"
        title="Clique para alterar a data de vencimento">
        <span>${formatDateBr(dueDateStr)}</span>
        <i class="fa-solid fa-calendar-pen text-[10px] text-slate-400 group-hover:text-emerald-600 transition"></i>
      </button>
    `;

    // Botão interativo de status
    const statusInfo = getTransactionStatusInfo(tx);
    const statusBtn = `
      <button type="button" onclick="toggleTransactionStatus('${tx.id}')" 
        class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border transition ${statusInfo.badgeClass}" 
        title="Clique para alternar: ${statusInfo.nextAction}">
        <i class="${statusInfo.icon} text-[10px]"></i>
        <span>${statusInfo.label}</span>
      </button>
    `;

    // Row Desktop
    tableHtml += `
      <tr class="hover:bg-slate-50 transition">
        <td class="py-2.5 px-3 whitespace-nowrap">${dueDateBtnDesktop}</td>
        <td class="py-3 px-4 whitespace-nowrap">
          ${statusBtn}
        </td>
        <td class="py-3 px-4 font-semibold text-slate-800">
          ${escapeHTML(tx.descricao)} ${installmentBadge} ${recurringBadge} ${pausedCardBadge} ${terceiroBadge} ${adiantamentoBadge}
        </td>
        <td class="py-3 px-4 text-slate-600 whitespace-nowrap">
          <span class="inline-flex items-center px-2 py-0.5 rounded-md text-xs bg-slate-100 font-medium">
            ${escapeHTML(tx.categoria)}
          </span>
        </td>
        <td class="py-3 px-4 text-slate-600 whitespace-nowrap text-xs">
          ${paymentLabel}
        </td>
        <td class="py-3 px-4 text-slate-600 whitespace-nowrap text-xs">
          ${escapeHTML(tx.responsavel || 'Casa')}
        </td>
        <td class="py-3 px-4 text-slate-500 whitespace-nowrap text-xs">
          <span class="inline-flex items-center gap-1 font-medium">
            <span>${userEmoji}</span> ${escapeHTML(tx.lancadoPor || 'Casal')}
          </span>
        </td>
        <td class="py-3 px-4 text-right font-bold ${valColor} whitespace-nowrap">
          ${isDespesa ? '-' : '+'}${formatBRL(tx.valor)}
        </td>
        <td class="py-3 px-4 text-center whitespace-nowrap">
          <div class="flex items-center justify-center gap-1.5">
            <button type="button" onclick="openQuickDueDateModal('${tx.id}')" class="w-7 h-7 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition flex items-center justify-center" title="Alterar Data de Vencimento">
              <i class="fa-solid fa-calendar-day text-xs"></i>
            </button>
            <button type="button" onclick="openTransactionModal(null, '${tx.id}')" class="w-7 h-7 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 transition flex items-center justify-center" title="Editar">
              <i class="fa-solid fa-pen text-xs"></i>
            </button>
            <button type="button" onclick="confirmDeleteTransaction('${tx.id}')" class="w-7 h-7 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition flex items-center justify-center" title="Excluir">
              <i class="fa-solid fa-trash text-xs"></i>
            </button>
          </div>
        </td>
      </tr>
    `;

    // Card Mobile
    mobileHtml += `
      <div class="p-3 bg-white rounded-xl mb-2 border border-slate-100 shadow-sm">
        <div class="flex items-start justify-between gap-2 mb-1.5">
          <div class="min-w-0 flex-1">
            <div class="flex items-center gap-1 flex-wrap">
              <span class="font-bold text-xs text-slate-800 truncate">${escapeHTML(tx.descricao)}</span>
              ${installmentBadge}
              ${recurringBadge}
              ${pausedCardBadge}
              ${terceiroBadge}
              ${adiantamentoBadge}
            </div>
            <div class="flex items-center gap-1.5 text-[11px] text-slate-400 flex-wrap mt-1">
              <button type="button" onclick="openQuickDueDateModal('${tx.id}')" class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-slate-100 hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 font-semibold transition" title="Alterar vencimento">
                <i class="fa-solid fa-calendar-day text-[10px]"></i>
                <span>${formatDateBr(dueDateStr)}</span>
              </button>
              <span>•</span>
              <span class="text-slate-600 font-medium">${escapeHTML(tx.categoria)}</span>
              <span>•</span>
              <span>${paymentLabel}</span>
            </div>
          </div>
          <div class="flex flex-col items-end flex-shrink-0">
            <span class="font-bold text-xs sm:text-sm ${valColor}">${isDespesa ? '-' : '+'}${formatBRL(tx.valor)}</span>
            <div class="mt-1">
              ${statusBtn}
            </div>
          </div>
        </div>
        
        <div class="flex items-center justify-between pt-1.5 border-t border-slate-50 text-[10px] text-slate-400">
          <div class="flex items-center gap-2">
            <span>${userEmoji} ${tx.lancadoPor}</span>
            <span>•</span>
            <span>Resp: ${tx.responsavel || 'Casa'}</span>
          </div>
          <div class="flex items-center gap-1">
            <button type="button" onclick="openQuickDueDateModal('${tx.id}')" class="p-1 text-slate-400 hover:text-indigo-600 transition" title="Alterar Vencimento">
              <i class="fa-solid fa-calendar-day text-[11px]"></i>
            </button>
            <button type="button" onclick="openTransactionModal(null, '${tx.id}')" class="p-1 text-slate-400 hover:text-emerald-600 transition" title="Editar">
              <i class="fa-solid fa-pen text-[11px]"></i>
            </button>
            <button type="button" onclick="confirmDeleteTransaction('${tx.id}')" class="p-1 text-slate-400 hover:text-rose-600 transition" title="Excluir">
              <i class="fa-solid fa-trash text-[11px]"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  });

  if (tbody) tbody.innerHTML = tableHtml;
  if (mobileList) mobileList.innerHTML = mobileHtml;
}

/**
 * Abre o modal rápido para alterar a data de vencimento de um lançamento no Extrato
 */
window.openQuickDueDateModal = function(txId) {
  if (!dbState || !dbState.transactions) return;
  const tx = dbState.transactions.find((t) => t.id === txId);
  if (!tx) return;

  const modal = document.getElementById('modal-edit-due-date');
  const idInput = document.getElementById('quick-due-date-tx-id');
  const descEl = document.getElementById('quick-due-date-desc');
  const dateInput = document.getElementById('quick-due-date-input');
  const repWrap = document.getElementById('quick-due-date-replicate-wrapper');
  const repChk = document.getElementById('quick-due-date-replicate');

  if (idInput) idInput.value = tx.id;
  if (descEl) descEl.textContent = tx.descricao || 'Lançamento';
  if (dateInput) dateInput.value = getTransactionDueDate(tx);
  if (repChk) repChk.checked = false;

  if (repWrap) {
    if (isFixedBillTransaction(tx)) {
      repWrap.classList.remove('hidden');
    } else {
      repWrap.classList.add('hidden');
    }
  }

  if (modal) modal.classList.remove('hidden');
};

window.closeQuickDueDateModal = function() {
  const modal = document.getElementById('modal-edit-due-date');
  if (modal) modal.classList.add('hidden');
};

window.handleSaveQuickDueDate = function(e) {
  e.preventDefault();
  const txId = document.getElementById('quick-due-date-tx-id')?.value;
  const newDate = document.getElementById('quick-due-date-input')?.value;
  const replicateAll = document.getElementById('quick-due-date-replicate')?.checked;

  if (!txId || !newDate) {
    showToast('Informe uma data de vencimento válida!', 'warning');
    return;
  }

  const tx = (dbState?.transactions || []).find((t) => t.id === txId);
  if (!tx) return;

  const newDay = parseInt(newDate.split('-')[2], 10) || 10;
  tx.data = newDate;
  tx.dataVencimento = newDate;

  if (replicateAll) {
    // Atualiza também o dia de vencimento na conta fixa vinculada e nos demais meses
    const hasRecGroup = !!tx.recorrenciaId;
    const matchedBill = hasRecGroup ? null : (dbState.recurringBills || []).find((b) => txMatchesRecurringBill(tx, b));
    if (matchedBill) {
      matchedBill.diaVencimento = newDay;
      if (matchedBill.monthlyOverrides) {
        Object.keys(matchedBill.monthlyOverrides).forEach((mKey) => {
          if (matchedBill.monthlyOverrides[mKey]) {
            matchedBill.monthlyOverrides[mKey].diaVencimento = newDay;
          }
        });
      }
    }

    const normDesc = (tx.descricao || '').toLowerCase().trim();
    let updatedCount = 0;
    dbState.transactions.forEach((other) => {
      if (other.id === tx.id || other.parcelaId) return;
      const matchesRecGroup = hasRecGroup && other.recorrenciaId === tx.recorrenciaId;
      const matchesBill = !hasRecGroup && matchedBill && txMatchesRecurringBill(other, matchedBill);
      const matchesDesc = !hasRecGroup && other.tipo === tx.tipo && (other.descricao || '').toLowerCase().trim() === normDesc;
      if (matchesRecGroup || matchesBill || matchesDesc) {
        const updatedDate = buildDateForMonth(other.mes || currentMonth, newDay);
        other.data = updatedDate;
        other.dataVencimento = updatedDate;
        updatedCount++;
      }
    });

    saveDatabase(currentUser);
    closeQuickDueDateModal();
    showToast(`Vencimento atualizado para dia ${newDay} em todos os meses (${updatedCount + 1} lançamentos)! 📅`, 'success');
    return;
  }

  // Se for conta fixa e editou só este mês, guarda o dia no override do mês atual se existir bill vinculada
  const matchedBill = (dbState.recurringBills || []).find((b) => txMatchesRecurringBill(tx, b));
  if (matchedBill && tx.mes) {
    if (!matchedBill.monthlyOverrides) matchedBill.monthlyOverrides = {};
    const eff = getEffectiveRecurringBill(matchedBill, tx.mes);
    matchedBill.monthlyOverrides[tx.mes] = {
      descricao: eff.descricao,
      diaVencimento: newDay,
      valor: eff.valor,
      categoria: eff.categoria,
      responsavel: eff.responsavel
    };
  }

  saveDatabase(currentUser);
  closeQuickDueDateModal();
  showToast(`Data de vencimento alterada para ${formatDateBr(newDate)}! 📅`, 'success');
};

function formatPaymentMethodName(method, cardMap) {
  if (method === 'pix') return '⚡ Pix';
  if (method === 'dinheiro') return '💵 Dinheiro/Débito';
  if (cardMap[method]) return `💳 ${cardMap[method]}`;
  return '💳 Cartão';
}

/**
 * Navega para o Extrato filtrado diretamente pela categoria clicada no Dashboard
 */
window.filterTransactionsByCategory = function(categoryName, options = {}) {
  if (!categoryName) return;

  ensureCategoriesSetup();
  updateCategoryDropdowns();
  activeBudgetRoleFilter = null;

  // Muda para a aba Extrato
  switchTab('transactions');

  // Marca origem para exibir o botão "Voltar ao Dashboard"
  cameFromAnalytics = !!options.fromAnalytics;
  const backBtn = document.getElementById('btn-back-to-analytics');
  if (backBtn) {
    if (cameFromAnalytics) backBtn.classList.remove('hidden');
    else backBtn.classList.add('hidden');
  }

  const searchInput = document.getElementById('filter-search');
  const typeSelect = document.getElementById('filter-type');
  const catSelect = document.getElementById('filter-category');
  const paySelect = document.getElementById('filter-payment');
  const statusSelect = document.getElementById('filter-status');

  if (searchInput) searchInput.value = '';
  if (paySelect) paySelect.value = 'all';

  // Aplica tipo coerente com o filtro ativo no Dashboard (despesa / receita / all)
  if (typeSelect) {
    if (options.type === 'despesa') typeSelect.value = 'despesa';
    else if (options.type === 'receita') typeSelect.value = 'receita';
    else typeSelect.value = 'all';
  }

  // Aplica status caso tenha sido filtrado no Dashboard
  if (statusSelect) {
    statusSelect.value = options.status && options.status !== 'all' ? options.status : 'all';
  }

  // Seleciona a categoria exata (criando option temporária se necessário)
  if (catSelect) {
    const hasOpt = Array.from(catSelect.options).some((opt) => opt.value === categoryName);
    if (!hasOpt) {
      const opt = document.createElement('option');
      opt.value = categoryName;
      opt.textContent = `🏷️ ${categoryName}`;
      catSelect.appendChild(opt);
    }
    catSelect.value = categoryName;
  }

  renderTransactionsTab();
  showToast(`Extrato filtrado por: ${categoryName}`, 'info');

  const tabEl = document.getElementById('tab-transactions');
  if (tabEl) tabEl.scrollIntoView({ behavior: 'smooth' });
};

/**
 * Navega para o Extrato filtrado pelo grupo de um Teto Mensal clicado
 */
window.filterTransactionsByBudget = function(budgetKey) {
  if (!budgetKey) return;
  ensureBudgetsSetup();
  switchTab('transactions');

  const searchInput = document.getElementById('filter-search');
  const typeSelect = document.getElementById('filter-type');
  const catSelect = document.getElementById('filter-category');
  const paySelect = document.getElementById('filter-payment');
  const statusSelect = document.getElementById('filter-status');

  const settings = getBudgetSettings();
  const budgetItem = getBudgetItems().find((b) => b.id === budgetKey || b.legacyRole === budgetKey);

  if (searchInput) searchInput.value = '';
  if (typeSelect) typeSelect.value = 'despesa';
  if (catSelect) catSelect.value = 'all';
  if (paySelect) paySelect.value = 'all';
  if (statusSelect) statusSelect.value = settings.countMode === 'paid' ? 'pago' : 'all';

  activeBudgetRoleFilter = budgetItem ? budgetItem.id : budgetKey;
  renderTransactionsTab();

  const label = budgetItem ? budgetItem.name : budgetKey;
  showToast(`Filtrando extrato por teto: ${label}`, 'info');

  const tabEl = document.getElementById('tab-transactions');
  if (tabEl) tabEl.scrollIntoView({ behavior: 'smooth' });
};

/**
 * Navega para o Extrato aplicando o filtro correspondente ao KPI clicado no Dashboard
 */
function filterTransactionsByKPI(kpiType) {
  activeBudgetRoleFilter = null;
  // 1. Muda para a aba de Extrato & Lançamentos
  switchTab('transactions');

  // 2. Reseta busca e outros filtros para não conflitarem
  const searchInput = document.getElementById('filter-search');
  const typeSelect = document.getElementById('filter-type');
  const catSelect = document.getElementById('filter-category');
  const paySelect = document.getElementById('filter-payment');
  const statusSelect = document.getElementById('filter-status');

  if (searchInput) searchInput.value = '';
  if (catSelect) catSelect.value = 'all';
  if (paySelect) paySelect.value = 'all';
  if (statusSelect) statusSelect.value = 'all';

  let filterLabel = '';

  if (kpiType === 'receitas') {
    if (typeSelect) typeSelect.value = 'receita';
    filterLabel = 'Receitas Líquidas Reais';
  } else if (kpiType === 'fixas_variaveis') {
    if (typeSelect) typeSelect.value = 'contas_fixas';
    filterLabel = 'Contas Fixas & Variáveis (Pix / Débito)';
  } else if (kpiType === 'cartoes_ativos') {
    if (typeSelect) typeSelect.value = 'cartoes_ativos';
    filterLabel = 'Faturas dos Cartões Ativos (Mês)';
  } else if (kpiType === 'saldo_livre') {
    if (typeSelect) typeSelect.value = 'all';
    filterLabel = 'Extrato Completo (Composição do Saldo Livre)';
  }

  // 3. Renderiza o extrato filtrado
  renderTransactionsTab();

  // 4. Feedback e rolagem suave até a lista
  showToast(`Filtrando extrato por: ${filterLabel}`, 'info');

  const tabEl = document.getElementById('tab-transactions');
  if (tabEl) {
    tabEl.scrollIntoView({ behavior: 'smooth' });
  }
}

/**
 * Limpa todos os filtros ativos e exibe todos os lançamentos do mês
 */
function clearTransactionFilters() {
  activeBudgetRoleFilter = null;
  const searchInput = document.getElementById('filter-search');
  const typeSelect = document.getElementById('filter-type');
  const catSelect = document.getElementById('filter-category');
  const paySelect = document.getElementById('filter-payment');
  const statusSelect = document.getElementById('filter-status');

  if (searchInput) searchInput.value = '';
  if (typeSelect) typeSelect.value = 'all';
  if (catSelect) catSelect.value = 'all';
  if (paySelect) paySelect.value = 'all';
  if (statusSelect) statusSelect.value = 'all';

  renderTransactionsTab();
  showToast('Filtros do extrato limpos', 'info');
}


// ============================================================
// 7.1 ABA: CONTAS & PAGAMENTOS (CHECKLIST MENSAL)
// ============================================================

window.setPaymentsFilter = function(filter) {
  currentPaymentsFilter = filter;
  const buttons = ['all', 'pending', 'paid'];
  buttons.forEach((b) => {
    const btn = document.getElementById(`btn-payfilter-${b}`);
    if (btn) {
      if (b === filter) {
        btn.className = 'payfilter-btn px-3 py-1.5 rounded-xl text-xs font-bold bg-indigo-600 text-white transition active:scale-95 shadow-xs';
      } else {
        btn.className = 'payfilter-btn px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200 transition active:scale-95';
      }
    }
  });
  renderPaymentsTab();
};

/**
 * Constrói a lista unificada de Contas & Pagamentos diretamente a partir das despesas operacionais
 * do Extrato do mês (fonte única de verdade: Extrato === Contas & Pagamentos === Dashboard).
 * - Todas as despesas fora de cartão aparecem com valor, vencimento e status EXATOS do Extrato.
 * - Cada cartão ATIVO com movimentação no mês aparece consolidado pelo valor líquido (getCardNetSummary).
 * - Cartões PAUSADOS ficam 100% fora das cobranças.
 */
function getMonthPaymentItems(monthId = currentMonth) {
  const totals = getMonthFinancialTotals(monthId);
  const opExpenses = totals.monthTxs.filter((tx) => tx.tipo === 'despesa');
  const recBills = dbState?.recurringBills || [];
  const items = [];

  // 1. Todas as despesas fora de cartão presentes no Extrato deste mês
  const nonCardExpenses = opExpenses.filter(
    (tx) => !getLinkedCardId(tx) && !totals.allCardIds.has(tx.formaPagamento)
  );

  nonCardExpenses.forEach((tx) => {
    const matchedRec = recBills.find((rb) => !getRecurringBillCardId(rb) && txMatchesRecurringBill(tx, rb)) || null;
    const dueDateStr = getTransactionDueDate(tx);
    const dueDay = parseInt((dueDateStr || '2026-11-10').split('-')[2], 10) || 10;
    const val = Math.round((parseFloat(tx.valor) || 0) * 100) / 100;
    const isPaid = tx.status === 'pago' || tx.status === 'recebido';

    items.push({
      id: `tx:${tx.id}`,
      kind: 'tx',
      txId: tx.id,
      recurringBillId: matchedRec ? matchedRec.id : (tx.recurringBillId || null),
      cardId: null,
      descricao: tx.descricao,
      diaVencimento: dueDay,
      dueDateStr,
      valor: val,
      paidAmount: isPaid ? val : 0,
      pendingAmount: isPaid ? 0 : val,
      categoria: tx.categoria || 'Contas de Consumo',
      responsavel: tx.responsavel || 'Casa',
      formaPagamento: tx.formaPagamento || 'pix',
      isPaid,
      isPartial: false,
      paidTx: tx,
      paidDate: isPaid ? (tx.paidAt || tx.data) : null,
      hasMonthlyOverride: !!(matchedRec && matchedRec.monthlyOverrides && matchedRec.monthlyOverrides[monthId]),
      parcelasTotal: tx.parcelasTotal || 1,
      parcelaAtual: tx.parcelaAtual || 1,
      recorrente: !!(tx.recorrente || tx.recorrenciaId),
      recorrenciaAte: tx.recorrenciaAte || null
    });
  });

  // 2. Faturas consolidadas de TODOS os cartões ATIVOS com movimentação no mês
  const activeCards = (dbState?.cards || []).filter((c) => c.status === 'ativo');
  activeCards.forEach((card) => {
    const summary = getCardNetSummary(card.id, monthId);
    if (summary.cardTxs.length === 0 && summary.net <= 0) return;

    const netVal = summary.net;
    const paidRaw = summary.cardTxs
      .filter((t) => t.status === 'pago' || t.status === 'recebido')
      .reduce((acc, t) => acc + (parseFloat(t.valor) || 0), 0);
    const allPaid = summary.cardTxs.length > 0 && summary.cardTxs.every(
      (t) => t.status === 'pago' || t.status === 'recebido'
    );
    const paidAmount = allPaid ? netVal : Math.min(netVal, Math.round(paidRaw * 100) / 100);
    const pendingAmount = Math.max(0, Math.round((netVal - paidAmount) * 100) / 100);
    const isPartial = !allPaid && paidAmount > 0;
    const latestPaidTx = summary.cardTxs.find((t) => t.status === 'pago' || t.status === 'recebido') || summary.cardTxs[0] || null;
    const dueDay = card.diaVencimento || 10;
    const dueDateStr = buildDateForMonth(monthId, dueDay);

    items.push({
      id: `card:${card.id}`,
      kind: 'card',
      txId: latestPaidTx ? latestPaidTx.id : null,
      recurringBillId: null,
      cardId: card.id,
      cardColor: card.cor || '#4f46e5',
      descricao: `Fatura ${card.nome}`,
      diaVencimento: dueDay,
      dueDateStr,
      valor: netVal,
      grossValue: summary.gross,
      deductions: summary.deductions,
      advances: summary.advances || 0,
      itemsCount: summary.cardTxs.length,
      paidAmount,
      pendingAmount,
      categoria: 'Cartão de Crédito',
      responsavel: card.titular || 'Casa',
      formaPagamento: card.id,
      isPaid: allPaid,
      isPartial,
      paidTx: latestPaidTx,
      paidDate: allPaid && latestPaidTx ? (latestPaidTx.paidAt || latestPaidTx.data) : null,
      hasMonthlyOverride: false
    });
  });

  return { items, totals };
}

function renderPaymentsTab() {
  if (!dbState) return;
  if (!dbState.recurringBills || !Array.isArray(dbState.recurringBills)) {
    dbState.recurringBills = JSON.parse(JSON.stringify(DEFAULT_RECURRING_BILLS));
  }

  const container = document.getElementById('payments-list-container');
  const emptyState = document.getElementById('payments-empty-state');
  const monthTitle = document.getElementById('payments-month-title');
  const progressText = document.getElementById('payments-progress-text');
  const progressBar = document.getElementById('payments-progress-bar');
  const kpiTotal = document.getElementById('payments-kpi-total');
  const kpiPaid = document.getElementById('payments-kpi-paid');
  const kpiPending = document.getElementById('payments-kpi-pending');
  const statusPill = document.getElementById('payments-status-pill');
  const badgeDesktop = document.getElementById('badge-pending-payments-desktop');
  const badgeMobile = document.getElementById('badge-pending-payments-mobile');
  const respFilter = document.getElementById('payments-filter-resp')?.value || 'all';

  const monthObj = MONTHS_LIST.find((m) => m.id === currentMonth);
  if (monthTitle) monthTitle.textContent = monthObj ? monthObj.label : currentMonth;

  // Fonte única de verdade: todos os itens vêm das despesas operacionais reais do Extrato no mês
  const { items: bills } = getMonthPaymentItems(currentMonth);

  // Cálculos de Totais e Progresso (idênticos ao centavo ao Extrato e ao Dashboard)
  const totalBills = bills.length;
  const paidCount = bills.filter((b) => b.isPaid).length;
  const pendingCount = totalBills - paidCount;
  const percent = totalBills > 0 ? Math.round((paidCount / totalBills) * 100) : 0;

  const totalForeseen = Math.round(bills.reduce((acc, b) => acc + b.valor, 0) * 100) / 100;
  const totalPaid = Math.round(bills.reduce((acc, b) => acc + b.paidAmount, 0) * 100) / 100;
  const totalPending = Math.round(bills.reduce((acc, b) => acc + b.pendingAmount, 0) * 100) / 100;

  if (progressText) progressText.textContent = `${paidCount} de ${totalBills} contas pagas (${percent}%)`;
  if (progressBar) progressBar.style.width = `${percent}%`;
  if (kpiTotal) kpiTotal.textContent = formatBRL(totalForeseen);
  if (kpiPaid) kpiPaid.textContent = formatBRL(totalPaid);
  if (kpiPending) kpiPending.textContent = formatBRL(totalPending);

  if (statusPill) {
    if (pendingCount === 0 && totalBills > 0) {
      statusPill.innerHTML = '<span class="w-2 h-2 rounded-full bg-emerald-400"></span> Todas as contas pagas! 🎉';
      statusPill.className = 'px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 flex items-center gap-1.5 border border-emerald-400/30';
    } else {
      statusPill.innerHTML = `<span class="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span> ${pendingCount} pendente(s)`;
      statusPill.className = 'px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 flex items-center gap-1.5 border border-amber-400/30';
    }
  }

  // Badges de pendência no menu de navegação
  if (badgeDesktop) {
    if (pendingCount > 0) {
      badgeDesktop.textContent = pendingCount;
      badgeDesktop.classList.remove('hidden');
    } else {
      badgeDesktop.classList.add('hidden');
    }
  }
  if (badgeMobile) {
    if (pendingCount > 0) {
      badgeMobile.classList.remove('hidden');
    } else {
      badgeMobile.classList.add('hidden');
    }
  }

  if (!container) return;

  // Aplica filtros de exibição
  let filteredBills = bills;
  if (currentPaymentsFilter === 'pending') {
    filteredBills = filteredBills.filter((b) => !b.isPaid);
  } else if (currentPaymentsFilter === 'paid') {
    filteredBills = filteredBills.filter((b) => b.isPaid);
  }

  if (respFilter !== 'all') {
    filteredBills = filteredBills.filter((b) => b.responsavel === respFilter);
  }

  // Ordena: Reserva de Emergência SEMPRE primeiro, depois por dia de vencimento
  filteredBills.sort((a, b) => {
    const aEmg = isEmergencyCategory(a.categoria) ? 0 : 1;
    const bEmg = isEmergencyCategory(b.categoria) ? 0 : 1;
    if (aEmg !== bEmg) return aEmg - bEmg;
    return (a.diaVencimento || 0) - (b.diaVencimento || 0);
  });

  // Sugestão opcional da Reserva de Emergência (quando ainda não foi lançada no Extrato do mês)
  const emgCfg = getEmergencyFundConfig();
  const hasEmergencyInMonth = bills.some((b) => isEmergencyCategory(b.categoria));
  let emergencySuggestionHtml = '';
  if (!hasEmergencyInMonth && !emgCfg.recurringDismissed && currentPaymentsFilter !== 'paid' && (respFilter === 'all' || respFilter === 'Casa')) {
    const suggestedVal = parseFloat(emgCfg.monthlySuggested) || EMERGENCY_DEFAULT_SUGGESTED;
    emergencySuggestionHtml = `
      <div class="p-3.5 sm:p-4 bg-emerald-50/70 rounded-2xl border border-dashed border-emerald-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div class="flex items-start gap-3 min-w-0">
          <div class="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 text-sm">
            <i class="fa-solid fa-shield-halved"></i>
          </div>
          <div class="min-w-0">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-emerald-600 text-white">Pague-se Primeiro</span>
              <h4 class="font-bold text-sm text-emerald-950">Reserva de Emergência (Sugestão: ${formatBRL(suggestedVal)})</h4>
            </div>
            <p class="text-xs text-emerald-800/80 mt-0.5">Ainda não lançada no Extrato deste mês — clique para lançar e já sincronizar com o Extrato.</p>
          </div>
        </div>
        <button type="button" onclick="quickSaveEmergencyContribution()" class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-bold text-xs shadow-sm transition flex items-center justify-center gap-1.5 whitespace-nowrap">
          <i class="fa-solid fa-piggy-bank"></i>
          <span>Guardar ${formatBRL(suggestedVal)}</span>
        </button>
      </div>
    `;
  }

  if (filteredBills.length === 0 && !emergencySuggestionHtml) {
    container.innerHTML = '';
    if (emptyState) emptyState.classList.remove('hidden');
    return;
  }

  if (emptyState) emptyState.classList.add('hidden');

  let html = emergencySuggestionHtml;
  filteredBills.forEach((b) => {
    // Status visual de vencimento (em atraso, no dia, 2 dias antes)
    const daysUntil = b.dueDateStr ? getDaysUntilDueDate(b.dueDateStr) : 999;
    let dueBadge = '';
    let dueCardHighlight = '';
    if (b.isPaid) {
      dueBadge = `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800"><i class="fa-solid fa-check"></i> Pago</span>`;
    } else if (b.isPartial) {
      dueBadge = `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-100 text-indigo-800"><i class="fa-solid fa-circle-half-stroke"></i> Parcial (${formatBRL(b.paidAmount)} pago)</span>`;
    } else if (daysUntil < 0) {
      dueBadge = `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-100 text-rose-800"><i class="fa-solid fa-triangle-exclamation"></i> Venceu dia ${b.diaVencimento}</span>`;
      dueCardHighlight = 'border-rose-300 bg-rose-50/30';
    } else if (daysUntil === 0) {
      dueBadge = `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-orange-100 text-orange-900 border border-orange-300 animate-pulse"><i class="fa-solid fa-bell"></i> Vence Hoje (dia ${b.diaVencimento})</span>`;
      dueCardHighlight = 'border-orange-300 bg-orange-50/35 ring-1 ring-orange-200/70';
    } else if (daysUntil === 1) {
      dueBadge = `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-900 border border-amber-300"><i class="fa-solid fa-bell"></i> Vence Amanhã (dia ${b.diaVencimento})</span>`;
      dueCardHighlight = 'border-amber-300 bg-amber-50/30';
    } else if (daysUntil === 2) {
      dueBadge = `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-900 border border-amber-200"><i class="fa-solid fa-clock"></i> Vence em 2 dias (dia ${b.diaVencimento})</span>`;
      dueCardHighlight = 'border-amber-200 bg-amber-50/20';
    } else {
      dueBadge = `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700">Vence dia ${b.diaVencimento}</span>`;
    }

    // Ícone da categoria
    let catIcon = 'fa-file-invoice-dollar';
    let catColor = 'bg-indigo-50 text-indigo-600';
    const isEmergencyBill = isEmergencyCategory(b.categoria);
    const isCardBill = b.kind === 'card';
    if (isEmergencyBill) {
      catIcon = 'fa-shield-halved';
      catColor = 'bg-emerald-100 text-emerald-700';
    } else if (isCardBill) {
      catIcon = 'fa-credit-card';
      catColor = 'bg-indigo-100 text-indigo-700';
    } else if (b.categoria === 'Moradia') {
      catIcon = 'fa-house';
      catColor = 'bg-blue-50 text-blue-600';
    } else if (b.categoria === 'Contas de Consumo') {
      catIcon = 'fa-bolt';
      catColor = 'bg-amber-50 text-amber-600';
    } else if ((b.categoria || '').includes('Pets') || (b.categoria || '').includes('Gatos')) {
      catIcon = 'fa-cat';
      catColor = 'bg-purple-50 text-purple-600';
    } else if (b.categoria === 'Lazer') {
      catIcon = 'fa-gamepad';
      catColor = 'bg-pink-50 text-pink-600';
    } else if (b.categoria === 'Saúde') {
      catIcon = 'fa-heart-pulse';
      catColor = 'bg-rose-50 text-rose-600';
    } else if (b.categoria === 'Transporte') {
      catIcon = 'fa-car';
      catColor = 'bg-sky-50 text-sky-600';
    }

    // Badge do responsável
    let respBadge = `<span class="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-100 text-slate-700">${escapeHTML(b.responsavel || 'Casa')}</span>`;
    if (b.responsavel === 'Victor') {
      respBadge = `<span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200/50">Victor</span>`;
    } else if (b.responsavel === 'Rafaela') {
      respBadge = `<span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-purple-50 text-purple-700 border border-purple-200/50">Rafaela</span>`;
    } else if (b.responsavel === 'Gatos') {
      respBadge = `<span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/50">Gatos 🐾</span>`;
    }

    // Badges extras (parcela ou abatimento de terceiros no cartão)
    let extraMetaBadge = '';
    if (isCardBill && b.itemsCount > 1) {
      extraMetaBadge += `<span class="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">${b.itemsCount} lançamentos</span>`;
    }
    if (isCardBill && b.deductions > 0) {
      extraMetaBadge += `<span class="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">Abatido terc.: -${formatBRL(b.deductions)}</span>`;
    }
    if (!isCardBill && b.parcelasTotal > 1) {
      extraMetaBadge += `<span class="px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">${b.parcelaAtual}/${b.parcelasTotal}</span>`;
    }
    if (!isCardBill && b.recorrente) {
      const ateObj = b.recorrenciaAte ? buildMonthObject(b.recorrenciaAte) : null;
      const ateShort = ateObj ? ` até ${ateObj.short}` : '';
      extraMetaBadge += `<span class="px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-teal-50 text-teal-700 border border-teal-200 inline-flex items-center gap-0.5"><i class="fa-solid fa-arrows-rotate text-[9px]"></i> Recorrente${ateShort}</span>`;
    }

    // Botão de ação (Validar vs Pago)
    let actionHtml = '';
    if (b.isPaid) {
      actionHtml = `
        <div class="flex items-center gap-2">
          <div class="text-right">
            <span class="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2.5 py-1 rounded-xl inline-flex items-center gap-1.5 shadow-2xs">
              <i class="fa-solid fa-circle-check text-emerald-600"></i> Pago no Extrato
            </span>
            <p class="text-[10px] text-slate-400 mt-0.5">${b.paidDate ? formatDateBr(b.paidDate) : ''}</p>
          </div>
          <button type="button" onclick="undoBillPayment('${b.id}', '${b.txId || ''}')" class="w-8 h-8 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition flex items-center justify-center shrink-0" title="Voltar para Pendente no Extrato">
            <i class="fa-solid fa-rotate-left text-xs"></i>
          </button>
        </div>
      `;
    } else {
      actionHtml = `
        <button type="button" onclick="openConfirmBillPaymentModal('${b.id}')" class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-bold text-xs shadow-sm transition flex items-center gap-1.5 whitespace-nowrap">
          <i class="fa-solid fa-check"></i>
          <span>Validar Pagamento</span>
        </button>
      `;
    }

    // Botões de editar e excluir sempre sincronizados com o Extrato e Cartões
    let editBtnHtml = '';
    let deleteBtnHtml = '';
    if (isCardBill) {
      editBtnHtml = `
        <button type="button" onclick="openInvoiceEditModal('${b.cardId}', '${currentMonth}')" class="w-8 h-8 rounded-xl text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 border border-slate-200 transition flex items-center justify-center shrink-0" title="Ajustar fatura deste cartão">
          <i class="fa-solid fa-pen text-xs"></i>
        </button>
      `;
      deleteBtnHtml = `
        <button type="button" onclick="openCardModal('${b.cardId}')" class="w-8 h-8 rounded-xl text-slate-400 hover:text-amber-600 hover:bg-amber-50 border border-slate-200 transition flex items-center justify-center shrink-0" title="Editar ou pausar cartão no Cofre">
          <i class="fa-solid fa-sliders text-xs"></i>
        </button>
      `;
    } else if (b.recurringBillId) {
      editBtnHtml = `
        <button type="button" onclick="openRecurringBillModal('${b.recurringBillId}', '${b.txId}')" class="w-8 h-8 rounded-xl text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 border border-slate-200 transition flex items-center justify-center shrink-0" title="Editar conta fixa (atualiza Extrato)">
          <i class="fa-solid fa-pen text-xs"></i>
        </button>
      `;
      deleteBtnHtml = `
        <button type="button" onclick="deleteRecurringBill('${b.recurringBillId}', '${b.txId}')" class="w-8 h-8 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 border border-slate-200 transition flex items-center justify-center shrink-0" title="Excluir conta fixa do Extrato e próximos meses">
          <i class="fa-solid fa-trash text-xs"></i>
        </button>
      `;
    } else {
      editBtnHtml = `
        <button type="button" onclick="openTransactionModal(null, '${b.txId}')" class="w-8 h-8 rounded-xl text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 border border-slate-200 transition flex items-center justify-center shrink-0" title="Editar lançamento no Extrato">
          <i class="fa-solid fa-pen text-xs"></i>
        </button>
      `;
      deleteBtnHtml = `
        <button type="button" onclick="confirmDeleteTransaction('${b.txId}')" class="w-8 h-8 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 border border-slate-200 transition flex items-center justify-center shrink-0" title="Excluir lançamento do Extrato">
          <i class="fa-solid fa-trash text-xs"></i>
        </button>
      `;
    }

    html += `
      <div class="p-3.5 sm:p-4 bg-white rounded-2xl border ${isEmergencyBill ? 'border-emerald-300 bg-emerald-50/40 ring-1 ring-emerald-200/70' : (b.isPaid ? 'border-emerald-200/80 bg-emerald-50/20' : (dueCardHighlight || 'border-slate-200'))} shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-indigo-200 transition">
        <div class="flex items-start gap-3 min-w-0 flex-1">
          <div class="w-10 h-10 rounded-2xl ${catColor} flex items-center justify-center shrink-0 mt-0.5 text-sm shadow-inner">
            <i class="fa-solid ${catIcon}"></i>
          </div>
          <div class="min-w-0 flex-1">
            <div class="flex items-center gap-2 flex-wrap">
              ${isEmergencyBill ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-emerald-600 text-white">1º • Pague-se Primeiro</span>' : ''}
              <h4 class="font-bold text-sm text-slate-900 truncate">${escapeHTML(b.descricao)}</h4>
              ${dueBadge}
              ${respBadge}
              ${extraMetaBadge}
              ${b.hasMonthlyOverride ? '<span class="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-amber-50 text-amber-700 border border-amber-200">Ajustado neste mês</span>' : ''}
            </div>
            <div class="flex items-center gap-3 text-xs text-slate-500 mt-1 flex-wrap">
              <span>Vencimento: Dia <strong>${b.diaVencimento}</strong></span>
              <span>•</span>
              <span>Categoria: ${escapeHTML(b.categoria)}</span>
            </div>
          </div>
        </div>

        <div class="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 flex-wrap sm:flex-nowrap">
          <div class="text-left sm:text-right">
            <p class="text-[10px] text-slate-400 uppercase font-medium leading-none">${b.isPaid ? 'Valor Pago' : 'Valor no Extrato'}</p>
            <p class="text-base font-extrabold ${b.isPaid ? 'text-emerald-700' : 'text-slate-900'} mt-0.5">
              ${formatBRL(b.valor)}
            </p>
          </div>
          <div class="flex items-center gap-1.5">
            ${actionHtml}
            ${editBtnHtml}
            ${deleteBtnHtml}
          </div>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

/**
 * Abre o modal para validar e confirmar o pagamento de uma conta
 */
window.openConfirmBillPaymentModal = function(itemKey) {
  if (!dbState) return;

  let desc = 'Pagamento de Conta';
  let effectiveValor = 0;
  let method = 'pix';
  let resp = 'Casa';

  if (String(itemKey).startsWith('tx:')) {
    const txId = String(itemKey).slice(3);
    const tx = (dbState.transactions || []).find((t) => t.id === txId);
    if (!tx) return;
    desc = tx.descricao;
    effectiveValor = parseFloat(tx.valor) || 0;
    method = (tx.formaPagamento === 'pix' || tx.formaPagamento === 'dinheiro') ? tx.formaPagamento : 'pix';
    resp = tx.responsavel || 'Casa';
  } else if (String(itemKey).startsWith('card:')) {
    const cardId = String(itemKey).slice(5);
    const card = (dbState.cards || []).find((c) => c.id === cardId);
    if (!card) return;
    const summary = getCardNetSummary(cardId, currentMonth);
    desc = `Fatura ${card.nome}`;
    effectiveValor = summary.net;
    method = 'pix';
    resp = card.titular || 'Casa';
  } else {
    const rawBill = (dbState.recurringBills || []).find((b) => b.id === itemKey);
    if (!rawBill) return;
    const bill = getEffectiveRecurringBill(rawBill, currentMonth);
    const linkedCardId = getRecurringBillCardId(rawBill);
    desc = bill.descricao;
    effectiveValor = bill.valor;
    if (linkedCardId) {
      const summary = getCardNetSummary(linkedCardId, currentMonth);
      if (summary.cardTxs.length > 0) effectiveValor = summary.net;
    } else {
      const existingTx = findMatchingTxForBill(bill, currentMonth, rawBill.descricao);
      if (existingTx) effectiveValor = parseFloat(existingTx.valor) || effectiveValor;
    }
    method = linkedCardId ? 'pix' : (bill.formaPagamento || 'pix');
    resp = bill.responsavel || 'Casa';
  }

  const modal = document.getElementById('modal-validate-payment');
  const idInput = document.getElementById('val-bill-id');
  const descInput = document.getElementById('val-bill-desc');
  const amountInput = document.getElementById('val-bill-amount');
  const dateInput = document.getElementById('val-bill-date');
  const methodSelect = document.getElementById('val-bill-payment-method');
  const respSelect = document.getElementById('val-bill-resp');
  const monthLabel = document.getElementById('val-bill-month-label');

  if (idInput) idInput.value = itemKey;
  if (descInput) descInput.value = desc;
  if (amountInput) amountInput.value = formatInputDecimalBR(effectiveValor);
  if (dateInput) dateInput.value = new Date().toISOString().split('T')[0];
  if (methodSelect) methodSelect.value = method;
  if (respSelect) respSelect.value = resp;

  const mObj = MONTHS_LIST.find((m) => m.id === currentMonth);
  if (monthLabel) monthLabel.textContent = mObj ? mObj.label : currentMonth;

  if (modal) modal.classList.remove('hidden');
};

window.closeValidatePaymentModal = function() {
  const modal = document.getElementById('modal-validate-payment');
  if (modal) modal.classList.add('hidden');
};

/**
 * Confirma o pagamento e atualiza diretamente a despesa correspondente no Extrato do mês
 */
window.handleConfirmValidatePayment = function(e) {
  e.preventDefault();

  const itemKey = document.getElementById('val-bill-id').value;
  const valor = parseDecimalBR(document.getElementById('val-bill-amount').value);
  const data = document.getElementById('val-bill-date').value;
  const formaPagamento = document.getElementById('val-bill-payment-method').value;
  const responsavel = document.getElementById('val-bill-resp').value;

  if (!itemKey || isNaN(valor) || valor <= 0) {
    showToast('Informe um valor de pagamento válido (ex: 150,75)!', 'warning');
    return;
  }

  // Caso 1: Validação direta de transação do Extrato (tx:<id>)
  if (String(itemKey).startsWith('tx:')) {
    const txId = String(itemKey).slice(3);
    const tx = (dbState.transactions || []).find((t) => t.id === txId);
    if (!tx) return;

    tx.status = 'pago';
    tx.valor = valor;
    tx.paidAt = data;
    tx.data = data;
    tx.dataVencimento = tx.dataVencimento || buildDateForMonth(currentMonth, 10);
    tx.formaPagamento = formaPagamento;
    tx.responsavel = responsavel;
    tx.lancadoPor = currentUser;

    saveDatabase(currentUser);
    closeValidatePaymentModal();
    showToast(`Pagamento de "${tx.descricao}" (${formatBRL(valor)}) validado no Extrato! 🎉`, 'success');
    return;
  }

  // Caso 2: Validação de Fatura Consolidada de Cartão Ativo (card:<id>)
  if (String(itemKey).startsWith('card:')) {
    const cardId = String(itemKey).slice(5);
    const card = (dbState.cards || []).find((c) => c.id === cardId);
    const cardSummary = getCardNetSummary(cardId, currentMonth);
    const cardDesc = card ? `Fatura ${card.nome}` : 'Fatura Cartão';

    if (cardSummary.cardTxs.length > 0) {
      cardSummary.cardTxs.forEach((tx) => {
        tx.status = 'pago';
        tx.paidAt = data;
        tx.formaPagamento = cardId;
        tx.lancadoPor = currentUser;
      });
      if (cardSummary.cardTxs.length === 1 && cardSummary.deductions === 0) {
        cardSummary.cardTxs[0].valor = valor;
      }
    } else {
      const dueDate = buildDateForMonth(currentMonth, (card && card.diaVencimento) || 10);
      dbState.transactions.push({
        id: `tx_fat_${cardId}_${currentMonth}_${Date.now()}`,
        tipo: 'despesa',
        status: 'pago',
        valor: valor,
        mes: currentMonth,
        data: data,
        dataVencimento: dueDate,
        paidAt: data,
        descricao: cardDesc,
        categoria: 'Cartão de Crédito',
        responsavel: responsavel,
        formaPagamento: cardId,
        lancadoPor: currentUser,
        parcelasTotal: 1,
        parcelaAtual: 1
      });
    }

    saveDatabase(currentUser);
    closeValidatePaymentModal();
    showToast(`${cardDesc} (${formatBRL(valor)}) marcada como paga no Extrato! 🎉`, 'success');
    return;
  }

  // Caso 3: Compatibilidade com IDs antigos de recurringBills
  const billId = itemKey;
  const rawBill = (dbState.recurringBills || []).find((b) => b.id === billId);
  const bill = rawBill ? getEffectiveRecurringBill(rawBill, currentMonth) : null;
  const descricao = bill ? bill.descricao : 'Pagamento de Conta';
  const categoria = bill ? bill.categoria : 'Contas de Consumo';
  const linkedCardId = getRecurringBillCardId(rawBill);

  if (linkedCardId) {
    const cardSummary = getCardNetSummary(linkedCardId, currentMonth);
    if (cardSummary.cardTxs.length > 0) {
      cardSummary.cardTxs.forEach((tx) => {
        tx.status = 'pago';
        tx.paidAt = data;
        tx.formaPagamento = linkedCardId;
        tx.lancadoPor = currentUser;
      });
      if (cardSummary.cardTxs.length === 1 && cardSummary.deductions === 0) {
        cardSummary.cardTxs[0].valor = valor;
      }
    }
    saveDatabase(currentUser);
    closeValidatePaymentModal();
    showToast(`Fatura "${descricao}" (${formatBRL(valor)}) marcada como paga no Extrato! 🎉`, 'success');
    return;
  }

  const existingTx = bill ? findMatchingTxForBill(bill, currentMonth, rawBill?.descricao) : null;
  if (existingTx) {
    existingTx.status = 'pago';
    existingTx.valor = valor;
    existingTx.paidAt = data;
    existingTx.data = data;
    existingTx.dataVencimento = existingTx.dataVencimento || buildDateForMonth(currentMonth, bill.diaVencimento);
    existingTx.formaPagamento = formaPagamento;
    existingTx.responsavel = responsavel;
    existingTx.recurringBillId = billId;
    existingTx.lancadoPor = currentUser;
  } else {
    dbState.transactions.push({
      id: 'tx_pay_' + Date.now(),
      tipo: 'despesa',
      status: 'pago',
      valor: valor,
      mes: currentMonth,
      data: data,
      dataVencimento: buildDateForMonth(currentMonth, bill ? bill.diaVencimento : 10),
      paidAt: data,
      descricao: descricao,
      categoria: categoria,
      responsavel: responsavel,
      formaPagamento: formaPagamento,
      lancadoPor: currentUser,
      recurringBillId: billId,
      parcelasTotal: 1,
      parcelaAtual: 1
    });
  }

  saveDatabase(currentUser);
  closeValidatePaymentModal();
  showToast(`Pagamento de "${descricao}" (${formatBRL(valor)}) validado no Extrato! 🎉`, 'success');
};

/**
 * Desfaz a validação de pagamento e volta o status para Pendente no Extrato
 */
window.undoBillPayment = function(itemKey, txId = '') {
  if (!confirm('Deseja desfazer a validação deste pagamento e voltar para Pendente no Extrato?')) {
    return;
  }

  if (String(itemKey).startsWith('card:')) {
    const cardId = String(itemKey).slice(5);
    const cardSummary = getCardNetSummary(cardId, currentMonth);
    cardSummary.cardTxs.forEach((tx) => {
      tx.status = 'pendente';
      delete tx.paidAt;
    });
    saveDatabase(currentUser);
    showToast('Pagamento da fatura desfeito no Extrato.', 'info');
    return;
  }

  if (String(itemKey).startsWith('tx:')) {
    const targetId = String(itemKey).slice(3);
    const targetTx = (dbState.transactions || []).find((t) => t.id === targetId);
    if (targetTx) {
      targetTx.status = 'pendente';
      delete targetTx.paidAt;
    }
    saveDatabase(currentUser);
    showToast('Pagamento voltou para Pendente no Extrato.', 'info');
    return;
  }

  const rawBill = (dbState.recurringBills || []).find((b) => b.id === itemKey);
  const linkedCardId = getRecurringBillCardId(rawBill);
  if (linkedCardId) {
    const cardSummary = getCardNetSummary(linkedCardId, currentMonth);
    cardSummary.cardTxs.forEach((tx) => {
      tx.status = 'pendente';
      delete tx.paidAt;
    });
    saveDatabase(currentUser);
    showToast('Pagamento da fatura desfeito com sucesso.', 'info');
    return;
  }

  const targetTx = txId
    ? dbState.transactions.find((t) => t.id === txId)
    : dbState.transactions.find((t) => t.mes === currentMonth && t.recurringBillId === itemKey);

  if (targetTx) {
    targetTx.status = 'pendente';
    delete targetTx.paidAt;
  }

  saveDatabase(currentUser);
  showToast('Pagamento desfeito com sucesso.', 'info');
};

/**
 * Gestão de Contas Recorrentes (Nova Conta Fixa / Editar / Excluir) — sempre sincronizada com o Extrato
 */
window.openRecurringBillModal = function(billIdToEdit = null, linkedTxId = null) {
  const modal = document.getElementById('modal-recurring-bill');
  const title = document.getElementById('recurring-modal-title');
  const idInput = document.getElementById('rec-bill-id');
  const descInput = document.getElementById('rec-bill-desc');
  const dayInput = document.getElementById('rec-bill-day');
  const amountInput = document.getElementById('rec-bill-amount');
  const catSelect = document.getElementById('rec-bill-cat');
  const respSelect = document.getElementById('rec-bill-resp');
  const btnDelete = document.getElementById('btn-delete-recurring-bill');

  if (billIdToEdit) {
    const rawBill = (dbState?.recurringBills || []).find((b) => b.id === billIdToEdit);
    const bill = rawBill ? getEffectiveRecurringBill(rawBill, currentMonth) : null;
    const tx = linkedTxId
      ? (dbState?.transactions || []).find((t) => t.id === linkedTxId)
      : (bill ? findMatchingTxForBill(bill, currentMonth, rawBill?.descricao) : null);

    if (bill) {
      const effectiveVal = tx ? parseFloat(tx.valor) : bill.valor;
      const effectiveDay = tx
        ? (parseInt((getTransactionDueDate(tx) || '2026-11-10').split('-')[2], 10) || bill.diaVencimento || 10)
        : (bill.diaVencimento || 10);

      if (title) title.textContent = 'Editar Conta Fixa Recorrente';
      if (idInput) idInput.value = bill.id;
      if (descInput) descInput.value = tx ? tx.descricao : bill.descricao;
      if (dayInput) dayInput.value = effectiveDay;
      if (amountInput) amountInput.value = effectiveVal !== undefined ? formatInputDecimalBR(effectiveVal) : '';
      if (catSelect) catSelect.value = (tx && tx.categoria) || bill.categoria || 'Moradia';
      if (respSelect) respSelect.value = (tx && tx.responsavel) || bill.responsavel || 'Casa';
      if (btnDelete) btnDelete.classList.remove('hidden');
    }
  } else {
    if (title) title.textContent = 'Nova Conta Fixa Recorrente';
    if (idInput) idInput.value = '';
    if (descInput) descInput.value = '';
    if (dayInput) dayInput.value = 10;
    if (amountInput) amountInput.value = '';
    if (catSelect) catSelect.value = 'Moradia';
    if (respSelect) respSelect.value = 'Casa';
    if (btnDelete) btnDelete.classList.add('hidden');
  }

  if (modal) modal.classList.remove('hidden');
};

window.closeRecurringBillModal = function() {
  const modal = document.getElementById('modal-recurring-bill');
  if (modal) modal.classList.add('hidden');
};

/**
 * Aplica alterações de uma conta fixa conforme escopo escolhido (only_current | from_current | all_months)
 * garantindo que o Extrato reflita exatamente o mesmo valor e vencimento.
 */
function applyRecurringBillUpdateWithScope(billId, newData, scope) {
  const idx = (dbState.recurringBills || []).findIndex((b) => b.id === billId);
  if (idx < 0) return;

  const bill = dbState.recurringBills[idx];
  const prevDesc = bill.descricao;
  const prevEffective = getEffectiveRecurringBill(bill, currentMonth);

  const upsertMonthTx = (targetMonthId) => {
    const existing = findMatchingTxForBill(bill, targetMonthId, prevEffective?.descricao || prevDesc);
    const newDate = buildDateForMonth(targetMonthId, newData.diaVencimento);
    if (existing) {
      existing.descricao = newData.descricao;
      existing.valor = newData.valor;
      existing.categoria = newData.categoria;
      existing.responsavel = newData.responsavel;
      existing.data = newDate;
      existing.dataVencimento = newDate;
      existing.recurringBillId = bill.id;
      return true;
    }
    dbState.transactions.push({
      id: `tx_rec_${bill.id}_${targetMonthId}_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      tipo: 'despesa',
      status: 'pendente',
      valor: newData.valor,
      mes: targetMonthId,
      data: newDate,
      dataVencimento: newDate,
      descricao: newData.descricao,
      categoria: newData.categoria,
      responsavel: newData.responsavel,
      formaPagamento: bill.formaPagamento || 'pix',
      lancadoPor: currentUser,
      recurringBillId: bill.id,
      parcelasTotal: 1,
      parcelaAtual: 1
    });
    return true;
  };

  if (scope === 'only_current') {
    if (!bill.monthlyOverrides) bill.monthlyOverrides = {};
    bill.monthlyOverrides[currentMonth] = {
      descricao: newData.descricao,
      diaVencimento: newData.diaVencimento,
      valor: newData.valor,
      categoria: newData.categoria,
      responsavel: newData.responsavel
    };

    upsertMonthTx(currentMonth);

    saveDatabase(currentUser);
    closeRecurringBillModal();
    const mObj = MONTHS_LIST.find((m) => m.id === currentMonth);
    showToast(`Conta "${newData.descricao}" atualizada no Extrato e Contas apenas em ${mObj ? mObj.short : currentMonth}!`, 'success');
    return;
  }

  if (scope === 'from_current') {
    if (!bill.monthlyOverrides) bill.monthlyOverrides = {};
    MONTHS_LIST.forEach((m) => {
      if (m.id < currentMonth && !bill.monthlyOverrides[m.id]) {
        bill.monthlyOverrides[m.id] = {
          descricao: bill.descricao,
          diaVencimento: bill.diaVencimento,
          valor: bill.valor,
          categoria: bill.categoria,
          responsavel: bill.responsavel
        };
      } else if (m.id >= currentMonth && bill.monthlyOverrides[m.id]) {
        delete bill.monthlyOverrides[m.id];
      }
    });

    dbState.recurringBills[idx] = {
      ...bill,
      ...newData
    };

    let updatedTxs = 0;
    MONTHS_LIST.forEach((m) => {
      if (m.id >= currentMonth) {
        if (upsertMonthTx(m.id)) updatedTxs++;
      }
    });

    saveDatabase(currentUser);
    closeRecurringBillModal();
    const mObj = MONTHS_LIST.find((m) => m.id === currentMonth);
    showToast(`Conta "${newData.descricao}" replicada no Extrato e Contas de ${mObj ? mObj.short : currentMonth} em diante (${updatedTxs} meses)!`, 'success');
    return;
  }

  // scope === 'all_months'
  dbState.recurringBills[idx] = {
    ...bill,
    ...newData,
    monthlyOverrides: {}
  };

  let updatedTxs = 0;
  MONTHS_LIST.forEach((m) => {
    const existing = findMatchingTxForBill(bill, m.id, prevDesc);
    if (existing) {
      existing.descricao = newData.descricao;
      existing.valor = newData.valor;
      existing.categoria = newData.categoria;
      existing.responsavel = newData.responsavel;
      const newDate = buildDateForMonth(m.id, newData.diaVencimento);
      existing.data = newDate;
      existing.dataVencimento = newDate;
      existing.recurringBillId = bill.id;
      updatedTxs++;
    } else if (m.id >= currentMonth) {
      upsertMonthTx(m.id);
      updatedTxs++;
    }
  });

  saveDatabase(currentUser);
  closeRecurringBillModal();
  showToast(`Conta fixa "${newData.descricao}" replicada para TODOS os meses no Extrato (${updatedTxs} lançamentos)! 🎉`, 'success');
}

window.handleSaveRecurringBill = function(e) {
  e.preventDefault();

  const id = document.getElementById('rec-bill-id')?.value;
  const descEl = document.getElementById('rec-bill-desc');
  const dayEl = document.getElementById('rec-bill-day');
  const amountEl = document.getElementById('rec-bill-amount');
  const catEl = document.getElementById('rec-bill-cat');
  const respEl = document.getElementById('rec-bill-resp');

  const descricao = descEl ? descEl.value.trim() : '';
  const diaVencimento = dayEl ? parseInt(dayEl.value || '10', 10) : 10;
  const valor = amountEl ? parseDecimalBR(amountEl.value) : NaN;

  if (!descricao) {
    showToast('Informe o nome ou descrição da conta!', 'warning');
    return;
  }
  if (isNaN(valor) || valor <= 0) {
    showToast('Informe um valor numérico válido maior que zero (ex: 968,08)!', 'warning');
    return;
  }

  if (!dbState.recurringBills) dbState.recurringBills = [];

  const newData = {
    descricao,
    diaVencimento,
    valor,
    categoria: catEl ? catEl.value : 'Outros',
    responsavel: respEl ? respEl.value : 'Casa'
  };

  if (id) {
    const mObj = MONTHS_LIST.find((m) => m.id === currentMonth);
    const monthLabel = mObj ? mObj.label : currentMonth;
    const summaryHtml = `
      Você alterou a conta fixa <strong>${escapeHTML(descricao)}</strong> para
      <strong>${formatBRL(valor)}</strong> (vencimento dia <strong>${diaVencimento}</strong>).<br>
      <span class="text-slate-500 mt-1 block">Deseja replicar essas alterações para todos os meses ou manter apenas em <strong>${monthLabel}</strong>?</span>
    `;
    openReplicateFixedModal(summaryHtml, currentMonth, (scope) => {
      applyRecurringBillUpdateWithScope(id, newData, scope);
    });
    return;
  }

  const newBill = {
    id: 'rec_' + Date.now(),
    ...newData,
    formaPagamento: 'pix',
    ativo: true,
    monthlyOverrides: {}
  };
  dbState.recurringBills.push(newBill);

  // Lança automaticamente no Extrato do mês atual até o final da projeção sem duplicar meses já lançados!
  let createdCount = 0;
  let skippedCount = 0;
  MONTHS_LIST.forEach((m, idx) => {
    if (m.id >= currentMonth) {
      const existing = findMatchingTxForBill(newBill, m.id);
      if (existing) {
        if (!existing.recurringBillId) existing.recurringBillId = newBill.id;
        skippedCount++;
        return;
      }
      const dueDate = buildDateForMonth(m.id, diaVencimento);
      dbState.transactions.push({
        id: `tx_rec_${newBill.id}_${m.id}_${idx}`,
        tipo: 'despesa',
        status: 'pendente',
        valor: valor,
        mes: m.id,
        data: dueDate,
        dataVencimento: dueDate,
        descricao: descricao,
        categoria: newData.categoria,
        responsavel: newData.responsavel,
        formaPagamento: 'pix',
        lancadoPor: currentUser,
        recurringBillId: newBill.id,
        parcelasTotal: 1,
        parcelaAtual: 1,
        recorrente: true
      });
      createdCount++;
    }
  });

  saveDatabase(currentUser);
  closeRecurringBillModal();
  const skipMsg = skippedCount > 0 ? ` • ${skippedCount} já existente(s) vinculado(s) sem duplicar` : '';
  showToast(`Conta fixa "${descricao}" (${formatBRL(valor)}) adicionada em Contas e no Extrato (${createdCount} meses${skipMsg})! 🎉`, 'success');
};

/**
 * Remove/apaga uma conta fixa dos compromissos recorrentes E remove suas pendências do Extrato
 */
window.deleteRecurringBill = function(billId, linkedTxId = null) {
  if (!dbState || !dbState.recurringBills) return;
  const bill = dbState.recurringBills.find((b) => b.id === billId);
  if (!bill) {
    if (linkedTxId) confirmDeleteTransaction(linkedTxId);
    return;
  }

  if (confirm(`Deseja realmente apagar a conta fixa "${bill.descricao}"?\n\nEla será removida de Contas & Pagamentos E do Extrato a partir deste mês (${currentMonth}) nos meses seguintes.`)) {
    if (bill.id === 'rec_reserva_emergencia' || isEmergencyCategory(bill.categoria)) {
      getEmergencyFundConfig().recurringDismissed = true;
    }
    // Remove todas as despesas pendentes desta conta fixa a partir de currentMonth no Extrato
    dbState.transactions = (dbState.transactions || []).filter((tx) => {
      if (linkedTxId && tx.id === linkedTxId && tx.status !== 'pago' && tx.status !== 'recebido') {
        return false;
      }
      if (tx.mes >= currentMonth && txMatchesRecurringBill(tx, bill) && tx.status !== 'pago' && tx.status !== 'recebido') {
        return false;
      }
      return true;
    });
    dbState.recurringBills = dbState.recurringBills.filter((b) => b.id !== billId);
    saveDatabase(currentUser);
    closeRecurringBillModal();
    showToast(`Conta fixa "${bill.descricao}" removida de Contas e do Extrato! 🗑️`, 'info');
  }
};

window.deleteRecurringBillFromModal = function() {
  const id = document.getElementById('rec-bill-id')?.value;
  if (!id) return;
  window.deleteRecurringBill(id);
};


// ============================================================
// 8. ABA 3: CARTÕES & DÍVIDAS (PROJEÇÃO & COFRE)
// ============================================================

function renderCardsTab() {
  if (!dbState) return;

  const cards = dbState.cards || [];
  const activeCards = cards.filter((c) => c.status === 'ativo');
  const pausedCards = cards.filter((c) => c.status === 'pausado');

  // Prepara dados dos cartões ativos no mês selecionado (com abatimentos de terceiros)
  const activeCardsWithData = activeCards.map((c) => {
    const summary = getCardNetSummary(c.id, currentMonth);
    return {
      ...c,
      cardTxs: summary.cardTxs,
      deductionTxs: summary.deductionTxs,
      advanceTxs: summary.advanceTxs || [],
      invoiceGross: summary.gross,
      invoiceDeductions: summary.deductions,
      invoiceAdvances: summary.advances || 0,
      invoiceTotal: summary.net,
      purchaseCount: summary.cardTxs.length
    };
  });

  const grandTotalInvoices = activeCardsWithData.reduce((acc, c) => acc + c.invoiceTotal, 0);
  const totalPurchasesCount = activeCardsWithData.reduce((acc, c) => acc + c.purchaseCount, 0);
  const avgPerCard = activeCardsWithData.length > 0 ? (grandTotalInvoices / activeCardsWithData.length) : 0;

  // ==========================================
  // DASHBOARD 1: KPIs & RANKING COMPARATIVO GERAL
  // ==========================================
  const totalInvoicesEl = document.getElementById('cards-dash-total-invoices');
  if (totalInvoicesEl) totalInvoicesEl.textContent = formatBRL(grandTotalInvoices);

  const totalCardsLabelEl = document.getElementById('cards-dash-total-cards-label');
  if (totalCardsLabelEl) {
    totalCardsLabelEl.textContent = `${activeCardsWithData.length} ${activeCardsWithData.length === 1 ? 'cartão ativo' : 'cartões ativos'} no orçamento`;
  }

  const totalPurchasesEl = document.getElementById('cards-dash-total-purchases-count');
  if (totalPurchasesEl) {
    totalPurchasesEl.textContent = `${totalPurchasesCount} ${totalPurchasesCount === 1 ? 'compra' : 'compras'}`;
  }

  const avgPerCardEl = document.getElementById('cards-dash-avg-per-card');
  if (avgPerCardEl) {
    avgPerCardEl.textContent = `Média: ${formatBRL(avgPerCard)} por cartão`;
  }

  const sortedCards = [...activeCardsWithData].sort((a, b) => b.invoiceTotal - a.invoiceTotal);
  const topCardNameEl = document.getElementById('cards-dash-top-card-name');
  const topCardSubEl = document.getElementById('cards-dash-top-card-sub');

  if (sortedCards.length > 0 && sortedCards[0].invoiceTotal > 0) {
    const topCard = sortedCards[0];
    const topPct = grandTotalInvoices > 0 ? ((topCard.invoiceTotal / grandTotalInvoices) * 100).toFixed(0) : '0';
    if (topCardNameEl) topCardNameEl.textContent = `${topCard.nome} (${formatBRL(topCard.invoiceTotal)})`;
    if (topCardSubEl) topCardSubEl.textContent = `${topPct}% do total gasto em cartões (${topCard.titular})`;
  } else {
    if (topCardNameEl) topCardNameEl.textContent = 'Nenhum gasto';
    if (topCardSubEl) topCardSubEl.textContent = 'R$ 0,00 consumido em cartões no mês';
  }

  // Renderiza as Barras de Ranking no Dashboard 1
  const rankingContainer = document.getElementById('cards-ranking-bars-container');
  if (rankingContainer) {
    if (activeCardsWithData.length === 0) {
      rankingContainer.innerHTML = `<div class="p-4 text-center text-xs text-indigo-300/70 bg-white/5 rounded-2xl">Nenhum cartão ativo cadastrado.</div>`;
    } else if (grandTotalInvoices === 0) {
      rankingContainer.innerHTML = `<div class="p-4 text-center text-xs text-indigo-300/70 bg-white/5 rounded-2xl">Nenhum gasto registrado em cartões no mês de ${currentMonth}.</div>`;
    } else {
      let rankingHtml = '';
      sortedCards.forEach((c, idx) => {
        const pct = grandTotalInvoices > 0 ? ((c.invoiceTotal / grandTotalInvoices) * 100).toFixed(1) : '0.0';
        const posBadge = idx === 0 ? '🥇 1º' : (idx === 1 ? '🥈 2º' : (idx === 2 ? '🥉 3º' : `${idx + 1}º`));
        const barWidth = Math.max(parseFloat(pct), 2);

        rankingHtml += `
          <div class="bg-white/5 hover:bg-white/10 transition p-3 rounded-2xl border border-white/5 space-y-2">
            <div class="flex items-center justify-between text-xs sm:text-sm">
              <div class="flex items-center gap-2 min-w-0">
                <span class="font-bold text-xs ${idx === 0 ? 'text-amber-300' : 'text-slate-300'}">${posBadge}</span>
                <span class="w-3 h-3 rounded-full flex-shrink-0" style="background-color: ${c.cor || '#6366f1'}"></span>
                <span class="font-bold text-white truncate">${escapeHTML(c.nome)}</span>
                <span class="text-[10px] text-indigo-300/80 px-2 py-0.5 rounded-full bg-white/5 border border-white/10 hidden sm:inline-block">${escapeHTML(c.titular)}</span>
              </div>
              <div class="flex items-center gap-3 text-right flex-shrink-0">
                <span class="font-bold text-white font-mono">${formatBRL(c.invoiceTotal)}</span>
                <span class="text-xs font-semibold text-indigo-300 w-12 text-right">${pct}%</span>
              </div>
            </div>
            <!-- Barra de Progresso com Cor do Cartão -->
            <div class="w-full bg-black/30 rounded-full h-2 overflow-hidden">
              <div class="h-full rounded-full transition-all duration-500 shadow-sm" style="width: ${barWidth}%; background-color: ${c.cor || '#6366f1'};"></div>
            </div>
          </div>
        `;
      });
      rankingContainer.innerHTML = rankingHtml;
    }
  }

  // Banner de Adiantamentos Enviados a partir do mês atual
  const advBanner = document.getElementById('cards-advances-summary-banner');
  if (advBanner) {
    const sentAdvances = (dbState.transactions || []).filter(
      (tx) => tx.mes === currentMonth && tx.tipo === 'despesa' && tx.adiantamentoRole === 'origem'
    );
    if (sentAdvances.length === 0) {
      advBanner.classList.add('hidden');
      advBanner.innerHTML = '';
    } else {
      const totalSent = sentAdvances.reduce((acc, tx) => acc + (parseFloat(tx.valor) || 0), 0);
      const cardMap = {};
      cards.forEach((c) => { cardMap[c.id] = c.nome; });
      const itemsHtml = sentAdvances.map((tx) => {
        const cName = cardMap[tx.adiantamentoCartaoId] || 'Cartão';
        const dstObj = tx.adiantamentoMesDestino ? buildMonthObject(tx.adiantamentoMesDestino) : null;
        return `
          <div class="flex items-center justify-between gap-2 bg-teal-500/15 border border-teal-400/25 rounded-xl px-3 py-2 text-xs">
            <div class="min-w-0">
              <span class="font-bold text-teal-100">${escapeHTML(cName)}</span>
              <span class="text-teal-200/80 ml-1">→ fatura ${dstObj ? dstObj.short : (tx.adiantamentoMesDestino || '')}</span>
            </div>
            <div class="flex items-center gap-2 flex-shrink-0">
              <span class="font-bold font-mono text-teal-200">${formatBRL(tx.valor)}</span>
              <button type="button" onclick="revertAdvanceInvoice('${tx.adiantamentoId}')" class="w-6 h-6 rounded-lg bg-white/10 hover:bg-rose-500/40 text-teal-100 hover:text-white transition flex items-center justify-center" title="Desfazer adiantamento">
                <i class="fa-solid fa-rotate-left text-[10px]"></i>
              </button>
            </div>
          </div>
        `;
      }).join('');
      advBanner.innerHTML = `
        <div class="flex items-center justify-between text-xs text-teal-200 font-semibold uppercase tracking-wider">
          <span class="flex items-center gap-1.5"><i class="fa-solid fa-forward-fast text-teal-400"></i> Adiantamentos enviados deste mês</span>
          <span class="font-mono">${formatBRL(totalSent)}</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">${itemsHtml}</div>
      `;
      advBanner.classList.remove('hidden');
    }
  }

  // ==========================================
  // DASHBOARD 2: GRID DE CARTÕES ATIVOS COM CATEGORIAS E EXTRATO
  // ==========================================
  const activeGrid = document.getElementById('active-cards-grid');
  if (activeGrid) {
    if (activeCardsWithData.length === 0) {
      activeGrid.innerHTML = `
        <div class="col-span-3 p-6 text-center text-slate-400 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
          Nenhum cartão ativo cadastrado.
        </div>
      `;
    } else {
      let html = '';
      activeCardsWithData.forEach((c) => {
        // Agrupa as despesas por categoria específica
        let fastfoodSum = 0;
        let casaSum = 0;
        let pessoalSum = 0;
        let gatosSum = 0;
        let cartaoSum = 0;
        let outrosSum = 0;

        c.cardTxs.forEach((tx) => {
          const cat = (tx.categoria || '').toLowerCase();
          const val = parseFloat(tx.valor) || 0;
          if (cat.includes('fastfood') || cat.includes('delivery')) {
            fastfoodSum += val;
          } else if (cat.includes('casa') || cat.includes('moradia') || cat.includes('mercado')) {
            casaSum += val;
          } else if (cat.includes('pessoal') || cat.includes('pessoais')) {
            pessoalSum += val;
          } else if (cat.includes('gatos') || cat.includes('pets')) {
            gatosSum += val;
          } else if (cat.includes('cartão') || cat.includes('cartao') || cat.includes('fatura')) {
            cartaoSum += val;
          } else {
            outrosSum += val;
          }
        });

        // Monta badges de categorias se houver gasto
        let catPills = '';
        if (fastfoodSum > 0) {
          catPills += `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-50 text-amber-800 border border-amber-200 text-[11px] font-semibold">🍔 Fastfood: <strong>${formatBRL(fastfoodSum)}</strong></span>`;
        }
        if (casaSum > 0) {
          catPills += `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-blue-50 text-blue-800 border border-blue-200 text-[11px] font-semibold">🏠 Casa: <strong>${formatBRL(casaSum)}</strong></span>`;
        }
        if (pessoalSum > 0) {
          catPills += `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-purple-50 text-purple-800 border border-purple-200 text-[11px] font-semibold">👤 Pessoais: <strong>${formatBRL(pessoalSum)}</strong></span>`;
        }
        if (gatosSum > 0) {
          catPills += `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-semibold">🐾 Gatos: <strong>${formatBRL(gatosSum)}</strong></span>`;
        }
        if (cartaoSum > 0) {
          catPills += `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-indigo-50 text-indigo-800 border border-indigo-200 text-[11px] font-semibold">💳 Fatura/Cartão: <strong>${formatBRL(cartaoSum)}</strong></span>`;
        }
        if (outrosSum > 0) {
          catPills += `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-100 text-slate-700 border border-slate-200 text-[11px] font-semibold">📦 Outros: <strong>${formatBRL(outrosSum)}</strong></span>`;
        }
        if (!catPills) {
          catPills = `<span class="text-xs text-slate-400 italic">Nenhuma compra discriminada neste mês</span>`;
        }

        // Monta itens do extrato de compras do cartão + abatimentos de terceiros
        let purchasesListHtml = '';
        if (c.cardTxs.length === 0 && (!c.deductionTxs || c.deductionTxs.length === 0) && (!c.advanceTxs || c.advanceTxs.length === 0)) {
          purchasesListHtml = `
            <div class="py-4 text-center text-xs text-slate-400 bg-slate-50 rounded-xl border border-dashed border-slate-200">
              Nenhuma compra lançada neste cartão para o mês de ${currentMonth}.
            </div>
          `;
        } else {
          c.cardTxs.forEach((tx) => {
            const statusInfo = getTransactionStatusInfo(tx);
            const installmentTag = tx.totalParcelas > 1 || tx.parcelasTotal > 1 
              ? `<span class="bg-indigo-50 text-indigo-700 text-[10px] font-bold px-1.5 py-0.5 rounded border border-indigo-200 ml-1">${tx.parcelaAtual || 1}/${tx.totalParcelas || tx.parcelasTotal || 1}</span>` 
              : '';
            const recAteObj = tx.recorrenciaAte ? buildMonthObject(tx.recorrenciaAte) : null;
            const recurringTag = (tx.recorrente || tx.recorrenciaId)
              ? `<span class="bg-teal-50 text-teal-700 text-[10px] font-bold px-1.5 py-0.5 rounded border border-teal-200 ml-1 inline-flex items-center gap-0.5"><i class="fa-solid fa-arrows-rotate text-[9px]"></i> Recorrente${recAteObj ? ` até ${recAteObj.short}` : ''}</span>`
              : '';

            purchasesListHtml += `
              <div class="p-2.5 bg-slate-50 hover:bg-slate-100/80 rounded-xl border border-slate-200/80 transition flex items-center justify-between gap-2 text-xs">
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5 flex-wrap">
                    <span class="font-bold text-slate-800 truncate">${escapeHTML(tx.descricao)}</span>
                    ${installmentTag}
                    ${recurringTag}
                  </div>
                  <div class="flex items-center gap-2 text-[10px] text-slate-400 mt-0.5 flex-wrap">
                    <span>${formatDateBr(getTransactionDueDate(tx))}</span>
                    <span>•</span>
                    <span class="text-slate-600 font-medium">${escapeHTML(tx.categoria || 'Cartão de Crédito')}</span>
                    <span>•</span>
                    <span class="text-slate-500">${escapeHTML(tx.responsavel || 'Casa')}</span>
                  </div>
                </div>

                <div class="flex items-center gap-2 flex-shrink-0">
                  <button type="button" onclick="toggleTransactionStatus('${tx.id}')" class="px-2 py-0.5 rounded-full text-[10px] font-bold border transition ${statusInfo.badgeClass}" title="Alternar status">
                    <i class="${statusInfo.icon} mr-0.5"></i>${statusInfo.label}
                  </button>
                  <span class="font-bold font-mono text-slate-800">${formatBRL(tx.valor)}</span>
                  <button type="button" onclick="confirmDeleteTransaction('${tx.id}')" class="w-6 h-6 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition flex items-center justify-center" title="Excluir despesa">
                    <i class="fa-solid fa-trash text-[10px]"></i>
                  </button>
                </div>
              </div>
            `;
          });

          // Abatimentos de Terceiros aplicados neste cartão
          (c.deductionTxs || []).forEach((dTx) => {
            purchasesListHtml += `
              <div class="p-2.5 bg-indigo-50/70 rounded-xl border border-indigo-200/80 transition flex items-center justify-between gap-2 text-xs">
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5 flex-wrap">
                    <span class="bg-indigo-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">ABATIMENTO TERCEIRO</span>
                    <span class="font-bold text-indigo-950 truncate">${escapeHTML(dTx.descricao)}</span>
                  </div>
                  <div class="text-[10px] text-indigo-700/80 mt-0.5">
                    ${formatDateBr(getTransactionDueDate(dTx))} • Descontado desta fatura
                  </div>
                </div>
                <div class="flex items-center gap-2 flex-shrink-0">
                  <span class="font-bold font-mono text-emerald-700">- ${formatBRL(dTx.valor)}</span>
                  <button type="button" onclick="openTransactionModal(null, '${dTx.id}')" class="w-6 h-6 rounded-lg text-indigo-500 hover:text-indigo-800 hover:bg-indigo-100 transition flex items-center justify-center" title="Editar abatimento">
                    <i class="fa-solid fa-pen text-[10px]"></i>
                  </button>
                  <button type="button" onclick="confirmDeleteTransaction('${dTx.id}')" class="w-6 h-6 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition flex items-center justify-center" title="Excluir abatimento">
                    <i class="fa-solid fa-trash text-[10px]"></i>
                  </button>
                </div>
              </div>
            `;
          });

          // Adiantamentos aplicados nesta fatura (vindos de sobra de mês anterior)
          (c.advanceTxs || []).forEach((aTx) => {
            const srcObj = aTx.adiantamentoMesOrigem ? buildMonthObject(aTx.adiantamentoMesOrigem) : null;
            purchasesListHtml += `
              <div class="p-2.5 bg-teal-50/80 rounded-xl border border-teal-200/90 transition flex items-center justify-between gap-2 text-xs">
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-1.5 flex-wrap">
                    <span class="bg-teal-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded inline-flex items-center gap-0.5"><i class="fa-solid fa-forward-fast text-[8px]"></i> ADIANTAMENTO</span>
                    <span class="font-bold text-teal-950 truncate">${escapeHTML(aTx.descricao)}</span>
                  </div>
                  <div class="text-[10px] text-teal-700/80 mt-0.5">
                    ${formatDateBr(getTransactionDueDate(aTx))} • Pago com sobra de ${srcObj ? srcObj.label : (aTx.adiantamentoMesOrigem || 'mês anterior')}
                  </div>
                </div>
                <div class="flex items-center gap-2 flex-shrink-0">
                  <span class="font-bold font-mono text-teal-700">- ${formatBRL(aTx.valor)}</span>
                  <button type="button" onclick="revertAdvanceInvoice('${aTx.adiantamentoId}')" class="w-6 h-6 rounded-lg text-teal-600 hover:text-rose-600 hover:bg-rose-50 transition flex items-center justify-center" title="Desfazer adiantamento">
                    <i class="fa-solid fa-rotate-left text-[10px]"></i>
                  </button>
                </div>
              </div>
            `;
          });
        }

        // Badge de Fechamento & Vencimento do Cartão
        const hasCycleDates = c.diaFechamento || c.diaVencimento;
        const cycleBadgeHtml = hasCycleDates
          ? `<div class="flex items-center gap-2 flex-wrap mt-2 text-[11px] font-semibold">
              ${c.diaFechamento ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-white/15 border border-white/20 text-white/95"><i class="fa-solid fa-calendar-xmark text-[10px] opacity-80"></i> Fecha dia ${c.diaFechamento}</span>` : ''}
              ${c.diaVencimento ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-white/15 border border-white/20 text-white/95"><i class="fa-solid fa-calendar-day text-[10px] opacity-80"></i> Vence dia ${c.diaVencimento}</span>` : ''}
            </div>`
          : `<button type="button" onclick="openCardModal('${c.id}')" class="mt-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-[10px] text-white/80 transition">
              <i class="fa-solid fa-calendar-plus text-[9px]"></i> Definir fechamento e vencimento
            </button>`;

        // Info de Abatimento de Terceiros e Adiantamentos no Cartão
        const hasInvoiceDiscounts = c.invoiceDeductions > 0 || c.invoiceAdvances > 0;
        const discountParts = [];
        if (hasInvoiceDiscounts) discountParts.push(`Bruto: ${formatBRL(c.invoiceGross)}`);
        if (c.invoiceDeductions > 0) discountParts.push(`Terceiros: -${formatBRL(c.invoiceDeductions)}`);
        if (c.invoiceAdvances > 0) discountParts.push(`Adiantado: -${formatBRL(c.invoiceAdvances)}`);
        const deductionInfoHtml = discountParts.length > 0
          ? `<p class="text-[10px] text-emerald-300 font-semibold mt-1">${discountParts.join(' • ')}</p>`
          : '';

        html += `
          <div class="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden flex flex-col justify-between">
            <!-- Cabeçalho do Cartão Visual -->
            <div class="p-5 text-white flex flex-col justify-between min-h-[195px]" style="background: linear-gradient(135deg, ${c.cor || '#0f172a'} 0%, #0f172a 100%);">
              <div>
                <div class="flex items-start justify-between">
                  <div>
                    <span class="text-[10px] uppercase font-bold tracking-widest opacity-75">Cartão Ativo</span>
                    <h4 class="text-lg font-bold font-display tracking-tight">${escapeHTML(c.nome)}</h4>
                  </div>
                  <button type="button" onclick="openCardModal('${c.id}')" class="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition active:scale-95" title="Editar Cartão">
                    <i class="fa-solid fa-pen text-xs"></i>
                  </button>
                </div>
                <!-- Chip EMV Simulado -->
                <div class="card-chip mt-3 mb-1"></div>
                ${cycleBadgeHtml}
              </div>

              <div class="pt-3">
                <div class="flex justify-between items-end">
                  <div>
                    <p class="text-[10px] opacity-75 uppercase font-medium">Fatura ${hasInvoiceDiscounts ? 'Líquida ' : ''}(${currentMonth})</p>
                    <div class="flex items-center gap-1.5 flex-wrap">
                      <p class="text-base sm:text-lg font-bold font-display">${formatBRL(c.invoiceTotal)}</p>
                      <button type="button" onclick="openCardPurchaseModal('${c.id}')" class="px-2 py-0.5 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-white text-[10px] font-bold transition active:scale-95 flex items-center gap-1 shadow-sm" title="Adicionar compra neste cartão">
                        <i class="fa-solid fa-cart-plus text-[9px]"></i>
                        <span>+ Compra</span>
                      </button>
                      <button type="button" onclick="openInvoiceEditModal('${c.id}', '${currentMonth}')" class="px-2 py-0.5 rounded-lg bg-white/20 hover:bg-white/30 text-white text-[10px] font-bold transition active:scale-95 flex items-center gap-1" title="Ajustar fatura manualmente">
                        <i class="fa-solid fa-pen-to-square text-[9px]"></i>
                        <span>Ajustar</span>
                      </button>
                      <button type="button" onclick="openAdvanceInvoiceModal('${c.id}')" class="px-2 py-0.5 rounded-lg bg-teal-500/80 hover:bg-teal-500 text-white text-[10px] font-bold transition active:scale-95 flex items-center gap-1" title="Adiantar fatura do próximo mês com a sobra deste mês">
                        <i class="fa-solid fa-forward-fast text-[9px]"></i>
                        <span>Adiantar</span>
                      </button>
                    </div>
                    ${deductionInfoHtml}
                  </div>
                  <div class="text-right">
                    <p class="text-[10px] opacity-75 uppercase font-medium">Titular</p>
                    <p class="text-xs font-bold uppercase tracking-wider">${escapeHTML(c.titular)}</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Corpo: Dashboard 2 (Resumo por Categorias & Extrato de Compras) -->
            <div class="p-4 space-y-3 bg-white flex-1 flex flex-col justify-between">
              <!-- Mini Dashboard de Categorias do Cartão -->
              <div class="space-y-1.5">
                <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Gastos por Categoria</span>
                <div class="flex flex-wrap gap-1.5">
                  ${catPills}
                </div>
              </div>

              <!-- Accordion de Extrato do Cartão -->
              <div>
                <button type="button" onclick="toggleCardDrawer('${c.id}')" id="card-toggle-btn-${c.id}" class="w-full py-2 px-3 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold rounded-xl border border-slate-200 flex items-center justify-between transition active:scale-[0.99]">
                  <span class="flex items-center gap-1.5">
                    <i class="fa-solid fa-receipt text-indigo-600"></i>
                    <span>Ver Extrato (${c.cardTxs.length} ${c.cardTxs.length === 1 ? 'item' : 'itens'})</span>
                  </span>
                  <i id="card-arrow-${c.id}" class="fa-solid fa-chevron-down text-slate-400 text-xs transition-transform duration-200"></i>
                </button>

                <div id="card-drawer-${c.id}" class="hidden mt-2 pt-2 border-t border-slate-100 space-y-2 max-h-60 overflow-y-auto">
                  ${purchasesListHtml}
                  <div class="pt-2 text-center">
                    <button type="button" onclick="openCardPurchaseModal('${c.id}')" class="w-full py-1.5 px-3 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5">
                      <i class="fa-solid fa-plus text-[10px]"></i>
                      <span>Adicionar Nova Compra no ${escapeHTML(c.nome)}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      });
      activeGrid.innerHTML = html;
    }
  }

// Expande / recolhe o extrato detalhado de um cartão específico
window.toggleCardDrawer = function(cardId) {
  const drawer = document.getElementById(`card-drawer-${cardId}`);
  const arrow = document.getElementById(`card-arrow-${cardId}`);
  if (!drawer) return;
  const isHidden = drawer.classList.contains('hidden');
  if (isHidden) {
    drawer.classList.remove('hidden');
    if (arrow) arrow.classList.add('rotate-180');
  } else {
    drawer.classList.add('hidden');
    if (arrow) arrow.classList.remove('rotate-180');
  }
};

  // 2. Grid de Cartões Pausados (Cofre de Regularização Futura)
  const pausedGrid = document.getElementById('paused-cards-grid');
  if (pausedGrid) {
    if (pausedCards.length === 0) {
      pausedGrid.innerHTML = `
        <div class="col-span-2 p-6 text-center text-slate-400 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
          Nenhum cartão pausado no momento.
        </div>
      `;
    } else {
      let html = '';
      pausedCards.forEach((c) => {
        // Fatura do mês do cartão pausado se houver
        const invoiceTotal = dbState.transactions
          .filter((tx) => tx.mes === currentMonth && tx.formaPagamento === c.id && tx.tipo === 'despesa')
          .reduce((acc, tx) => acc + (parseFloat(tx.valor) || 0), 0);

        html += `
          <div class="bg-amber-50/70 border border-amber-200 rounded-2xl p-4 flex flex-col justify-between shadow-sm relative overflow-hidden">
            <div>
              <div class="flex items-start justify-between">
                <div class="flex items-center gap-2">
                  <span class="w-3 h-3 rounded-full" style="background-color: ${c.cor || '#820AD1'}"></span>
                  <h4 class="text-sm font-bold text-amber-950">${escapeHTML(c.nome)}</h4>
                </div>
                <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-amber-200/80 text-amber-900 border border-amber-300">
                  <i class="fa-solid fa-lock text-[9px] mr-1"></i>Pausado no Cofre
                </span>
              </div>

              <div class="my-3">
                <p class="text-xs text-amber-800/80">Saldo de Referência / Dívida Congelada:</p>
                <div class="flex items-baseline justify-between">
                  <p class="text-xl font-bold font-display text-amber-950">${formatBRL(c.saldoReferencia || 0)}</p>
                  ${invoiceTotal > 0 ? `<span class="text-xs text-amber-800 font-semibold bg-amber-100/80 px-2 py-0.5 rounded-md">Mês ${currentMonth}: ${formatBRL(invoiceTotal)}</span>` : ''}
                </div>
                <p class="text-[11px] text-amber-700 mt-1 italic">${escapeHTML(c.obs || 'Pausado para estabilização')}</p>
                ${(c.diaFechamento || c.diaVencimento) ? `
                  <div class="flex items-center gap-2 mt-1.5 text-[10px] font-semibold text-amber-900">
                    ${c.diaFechamento ? `<span class="px-2 py-0.5 rounded bg-amber-100 border border-amber-200">Fecha dia ${c.diaFechamento}</span>` : ''}
                    ${c.diaVencimento ? `<span class="px-2 py-0.5 rounded bg-amber-100 border border-amber-200">Vence dia ${c.diaVencimento}</span>` : ''}
                  </div>
                ` : ''}
              </div>
            </div>

            <div class="pt-2 border-t border-amber-200/60 flex items-center justify-between text-xs">
              <span class="text-amber-800 font-medium">Titular: <strong>${escapeHTML(c.titular)}</strong></span>
              <div class="flex items-center gap-1.5">
                <button type="button" onclick="openInvoiceEditModal('${c.id}', '${currentMonth}')" class="px-2.5 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-semibold text-xs active:scale-95 transition flex items-center gap-1" title="Ajustar fatura deste mês">
                  <i class="fa-solid fa-file-invoice-dollar text-[10px]"></i>
                  <span>Ajustar Faturas</span>
                </button>
                <button type="button" onclick="openCardModal('${c.id}')" class="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-semibold text-xs active:scale-95 transition flex items-center gap-1.5">
                  <i class="fa-solid fa-pen-to-square text-[10px]"></i>
                  <span>Editar</span>
                </button>
              </div>
            </div>
          </div>
        `;
      });
      pausedGrid.innerHTML = html;
    }
  }

  // 3. Projeção Mês a Mês das Faturas de Todos os Cartões (com células clicáveis)
  renderProjectionTable(cards);
}

function renderProjectionTable(allCards) {
  const thead = document.getElementById('projection-table-header');
  const tbody = document.getElementById('projection-table-body');
  if (!thead || !tbody) return;

  // Próximos meses (até 10 meses para exibição elegante)
  const currIdx = MONTHS_LIST.findIndex((m) => m.id === currentMonth);
  const startIdx = currIdx >= 0 ? currIdx : 0;
  const projectedMonths = MONTHS_LIST.slice(startIdx, startIdx + 8);

  // Cabeçalho da tabela
  let thHtml = `<th class="py-3 px-4">Cartão / Dívida</th>`;
  projectedMonths.forEach((m) => {
    thHtml += `<th class="py-3 px-2 text-right whitespace-nowrap">${m.short}</th>`;
  });
  thead.innerHTML = thHtml;

  // Linhas por cartão
  let bodyHtml = '';
  const monthSums = {};

  const activeCards = allCards.filter(c => c.status === 'ativo');
  const pausedCards = allCards.filter(c => c.status === 'pausado');

  // Função auxiliar para renderizar linha de cartão
  const renderCardRow = (c, isPaused = false) => {
    let row = `
      <tr class="hover:bg-slate-50 transition">
        <td class="py-2.5 px-4 font-bold text-slate-800 whitespace-nowrap flex items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full" style="background-color: ${c.cor || '#009EE3'}"></span>
            <span>${escapeHTML(c.nome)}</span>
            <span class="text-[10px] text-slate-400 font-normal">(${c.titular})</span>
          </div>
          <button type="button" onclick="openInvoiceEditModal('${c.id}', '${currentMonth}')" class="text-[10px] text-indigo-600 hover:text-indigo-800 font-semibold px-1.5 py-0.5 rounded bg-indigo-50" title="Ajustar faturas deste cartão">
            ✏️
          </button>
        </td>
    `;

    projectedMonths.forEach((m) => {
      const total = getCardNetSummary(c.id, m.id).net;

      if (!isPaused) {
        monthSums[m.id] = (monthSums[m.id] || 0) + total;
      }

      const isZero = total === 0;
      row += `
        <td class="py-2 px-1 text-right">
          <button type="button" onclick="openInvoiceEditModal('${c.id}', '${m.id}')" class="group w-full py-1 px-1.5 rounded-lg hover:bg-indigo-50 border border-transparent hover:border-indigo-200 text-right transition flex items-center justify-end gap-1 cursor-pointer" title="Clique para alterar a fatura de ${escapeHTML(c.nome)} em ${m.short}">
            <span class="font-mono text-xs ${isZero ? 'text-slate-300' : 'text-slate-900 font-bold'}">${formatBRL(total)}</span>
            <i class="fa-solid fa-pen text-[9px] text-indigo-400 opacity-0 group-hover:opacity-100 transition"></i>
          </button>
        </td>
      `;
    });

    row += `</tr>`;
    return row;
  };

  // Seção de Cartões Ativos
  if (activeCards.length > 0) {
    bodyHtml += `
      <tr class="bg-slate-100/50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
        <td colspan="${projectedMonths.length + 1}" class="py-1 px-4">Cartões Ativos (No Fluxo Operacional)</td>
      </tr>
    `;
    activeCards.forEach((c) => {
      bodyHtml += renderCardRow(c, false);
    });
  }

  // Linha de Total Geral dos Cartões Ativos
  bodyHtml += `
    <tr class="bg-slate-100 font-bold border-t-2 border-b border-slate-200">
      <td class="py-2.5 px-4 text-slate-900">Total Faturas Ativas</td>
  `;
  projectedMonths.forEach((m) => {
    const totalMes = monthSums[m.id] || 0;
    bodyHtml += `
      <td class="py-2.5 px-2 text-right font-mono text-xs text-indigo-700">
        ${formatBRL(totalMes)}
      </td>
    `;
  });
  bodyHtml += `</tr>`;

  // Seção de Cartões Pausados (Cofre)
  if (pausedCards.length > 0) {
    bodyHtml += `
      <tr class="bg-amber-100/40 text-[11px] font-bold uppercase tracking-wider text-amber-800">
        <td colspan="${projectedMonths.length + 1}" class="py-1 px-4">Cofre de Regularização / Pausados (Isolados do Saldo Livre)</td>
      </tr>
    `;
    pausedCards.forEach((c) => {
      bodyHtml += renderCardRow(c, true);
    });
  }

  tbody.innerHTML = bodyHtml;
}


// ============================================================
// 8.1 GESTÃO DE COMPRAS PARCELADAS NOS CARTÕES DE CRÉDITO
// ============================================================

/**
 * Retorna ou registra dinamicamente um mês no MONTHS_LIST caso avance além de 2027
 */
function getMonthById(monthId) {
  let m = MONTHS_LIST.find((item) => item.id === monthId);
  if (!m && monthId && monthId.includes('-')) {
    const parts = monthId.split('-');
    const year = parseInt(parts[0], 10);
    const monthNum = parseInt(parts[1], 10);
    const monthNames = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
    const monthShorts = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
    if (!isNaN(year) && !isNaN(monthNum) && monthNum >= 1 && monthNum <= 12) {
      m = {
        id: monthId,
        label: `${monthNames[monthNum - 1]} / ${year}`,
        short: `${monthShorts[monthNum - 1]}/${String(year).slice(2)}`
      };
      MONTHS_LIST.push(m);
    }
  }
  return m;
}

/**
 * Calcula o ID do mês futuro a partir de um mês base e um deslocamento numérico
 */
function getNextMonthString(currentMonthStr, offset = 0) {
  if (!currentMonthStr || !currentMonthStr.includes('-')) return currentMonth;
  const parts = currentMonthStr.split('-');
  let year = parseInt(parts[0], 10);
  let month = parseInt(parts[1], 10) + offset;
  while (month > 12) {
    month -= 12;
    year += 1;
  }
  while (month < 1) {
    month += 12;
    year -= 1;
  }
  const formattedMonth = month < 10 ? `0${month}` : `${month}`;
  const targetId = `${year}-${formattedMonth}`;
  getMonthById(targetId);
  return targetId;
}

/**
 * Calcula o mês/ano padrão de término para um valor recorrente (ex: Dezembro do ano inicial, ou do ano seguinte se já for Dezembro)
 */
function getDefaultRecurrenceEndMonth(startMonthId) {
  const safeStart = (startMonthId && /^\d{4}-\d{2}$/.test(startMonthId)) ? startMonthId : currentMonth;
  const [yStr, mStr] = safeStart.split('-');
  const startYear = parseInt(yStr, 10) || new Date().getFullYear();
  const startMonthNum = parseInt(mStr, 10) || 1;
  const endYear = startMonthNum === 12 ? startYear + 1 : startYear;
  return `${endYear}-12`;
}

/**
 * Popula o seletor de Ano final da recorrência e garante coerência com o mês de início
 */
function syncRecurrenceEndSelectors(mesSelectId, anoSelectId, startMonthId, forceDefault = false) {
  const mesEl = document.getElementById(mesSelectId);
  const anoEl = document.getElementById(anoSelectId);
  if (!mesEl || !anoEl) return;

  const safeStart = (startMonthId && /^\d{4}-\d{2}$/.test(startMonthId)) ? startMonthId : currentMonth;
  const [startYearStr] = safeStart.split('-');
  const startYear = parseInt(startYearStr, 10) || new Date().getFullYear();
  const prevYear = anoEl.value;
  const prevMes = mesEl.value;

  const years = [];
  for (let y = startYear; y <= startYear + 5; y++) {
    years.push(String(y));
  }
  anoEl.innerHTML = years.map((y) => `<option value="${y}">${y}</option>`).join('');

  if (forceDefault || !prevYear || !years.includes(prevYear)) {
    const defEnd = getDefaultRecurrenceEndMonth(safeStart);
    const [defY, defM] = defEnd.split('-');
    mesEl.value = defM;
    anoEl.value = years.includes(defY) ? defY : years[years.length - 1];
  } else {
    anoEl.value = prevYear;
    if (prevMes) mesEl.value = prevMes;
    const chosenEnd = `${anoEl.value}-${mesEl.value}`;
    if (chosenEnd < safeStart) {
      const defEnd = getDefaultRecurrenceEndMonth(safeStart);
      const [defY, defM] = defEnd.split('-');
      mesEl.value = defM;
      anoEl.value = years.includes(defY) ? defY : years[0];
    }
  }
}

/**
 * Calcula a lista de meses (YYYY-MM) de um valor recorrente entre startMonthId e endMonthId (inclusive)
 */
function getRecurrenceMonthRange(startMonthId, endMonthId, maxMonths = 60) {
  if (!startMonthId || !endMonthId || !/^\d{4}-\d{2}$/.test(startMonthId) || !/^\d{4}-\d{2}$/.test(endMonthId)) {
    return { valid: false, months: [], count: 0, reason: 'invalid' };
  }
  const [sy, sm] = startMonthId.split('-').map((n) => parseInt(n, 10));
  const [ey, em] = endMonthId.split('-').map((n) => parseInt(n, 10));
  const diff = (ey - sy) * 12 + (em - sm);
  if (diff < 0) {
    return { valid: false, months: [], count: 0, reason: 'before_start' };
  }
  const count = diff + 1;
  if (count > maxMonths) {
    return { valid: false, months: [], count, reason: 'too_many' };
  }
  const months = [];
  for (let i = 0; i < count; i++) {
    months.push(computeOffsetMonthId(startMonthId, i));
  }
  return { valid: true, months, count, reason: null };
}

/**
 * Verifica quais meses de uma recorrência já possuem um lançamento equivalente
 * (mesmo mês, tipo, forma de pagamento e descrição normalizada, excluindo compras parceladas).
 */
function findRecurringDuplicatesInMonths(months, { tipo, descricao, formaPagamento }) {
  const normDesc = normalizeTextSimple(descricao);
  if (!normDesc || !Array.isArray(months) || !dbState || !Array.isArray(dbState.transactions)) {
    return { existingMonths: [], newMonths: Array.isArray(months) ? [...months] : [] };
  }

  const existingMonths = [];
  const newMonths = [];

  months.forEach((mId) => {
    const hasDup = dbState.transactions.some(
      (t) =>
        t.mes === mId &&
        t.tipo === tipo &&
        t.formaPagamento === formaPagamento &&
        !t.parcelaId &&
        normalizeTextSimple(t.descricao) === normDesc
    );
    if (hasDup) existingMonths.push(mId);
    else newMonths.push(mId);
  });

  return { existingMonths, newMonths };
}

function formatMonthsPreviewList(monthIds, maxItems = 4) {
  if (!Array.isArray(monthIds) || monthIds.length === 0) return '';
  const shorts = monthIds.map((id) => {
    const obj = buildMonthObject(id);
    return obj ? obj.short : id;
  });
  if (shorts.length <= maxItems) return shorts.join(', ');
  return `${shorts.slice(0, maxItems).join(', ')} e +${shorts.length - maxItems}`;
}

let isSavingTransaction = false;
let isSavingCardPurchase = false;

/**
 * Alterna entre Valor Recorrente (Mês e Ano) e Parcelamento (1x até 36x) no modal de Compra no Cartão
 */
window.onCardPurchaseRecorrenteToggle = function() {
  const isRec = !!document.getElementById('card-purchase-recorrente')?.checked;
  const modeBox = document.getElementById('card-purchase-mode-box');
  const modePill = document.getElementById('card-purchase-mode-pill');
  const totalLabel = document.getElementById('card-purchase-total-label');
  const instWrap = document.getElementById('card-purchase-installments-wrap');
  const instValWrap = document.getElementById('card-purchase-installment-val-wrap');
  const instValInput = document.getElementById('card-purchase-installment-val');
  const recMesWrap = document.getElementById('card-purchase-rec-mes-wrap');
  const recAnoWrap = document.getElementById('card-purchase-rec-ano-wrap');
  const startLabel = document.getElementById('card-purchase-start-month-label');

  if (isRec) {
    if (modeBox) {
      modeBox.classList.remove('bg-slate-50', 'border-slate-200');
      modeBox.classList.add('bg-teal-50/60', 'border-teal-200');
    }
    if (modePill) {
      modePill.textContent = 'Recorrente (Mensal)';
      modePill.className = 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-100 text-teal-800 border border-teal-200 shrink-0';
    }
    if (totalLabel) totalLabel.textContent = 'Valor Mensal (R$)';
    if (instWrap) instWrap.classList.add('hidden');
    if (instValWrap) instValWrap.classList.add('hidden');
    if (instValInput) instValInput.required = false;
    if (recMesWrap) recMesWrap.classList.remove('hidden');
    if (recAnoWrap) recAnoWrap.classList.remove('hidden');
    if (startLabel) startLabel.textContent = 'Mês de Início da Recorrência';

    const startMonth = document.getElementById('card-purchase-start-month')?.value || currentMonth;
    syncRecurrenceEndSelectors('card-purchase-rec-mes', 'card-purchase-rec-ano', startMonth, false);
  } else {
    if (modeBox) {
      modeBox.classList.remove('bg-teal-50/60', 'border-teal-200');
      modeBox.classList.add('bg-slate-50', 'border-slate-200');
    }
    if (modePill) {
      modePill.textContent = 'Parcelado (1x a 36x)';
      modePill.className = 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-100 text-indigo-700 shrink-0';
    }
    if (totalLabel) totalLabel.textContent = 'Valor Total (R$)';
    if (instWrap) instWrap.classList.remove('hidden');
    if (instValWrap) instValWrap.classList.remove('hidden');
    if (instValInput) instValInput.required = true;
    if (recMesWrap) recMesWrap.classList.add('hidden');
    if (recAnoWrap) recAnoWrap.classList.add('hidden');
    if (startLabel) startLabel.textContent = 'Mês de Início da 1ª Parcela';
    onCardPurchaseTotalChange();
  }

  updateCardPurchasePreview();
};

window.onCardPurchaseStartMonthChange = function() {
  const startMonth = document.getElementById('card-purchase-start-month')?.value || currentMonth;
  syncRecurrenceEndSelectors('card-purchase-rec-mes', 'card-purchase-rec-ano', startMonth, false);
  updateCardPurchasePreview();
};

/**
 * Abre o modal para adicionar nova compra com parcelamento ou valor recorrente nos cartões
 */
window.openCardPurchaseModal = function(preferredCardId = null) {
  const modal = document.getElementById('modal-card-purchase');
  if (!modal) return;

  const cardSelect = document.getElementById('card-purchase-card');
  const monthSelect = document.getElementById('card-purchase-start-month');
  const dateInput = document.getElementById('card-purchase-date');
  const descInput = document.getElementById('card-purchase-desc');
  const totalInput = document.getElementById('card-purchase-total');
  const installmentsSelect = document.getElementById('card-purchase-installments');
  const installmentValInput = document.getElementById('card-purchase-installment-val');
  const recCheckbox = document.getElementById('card-purchase-recorrente');
  const catSelect = document.getElementById('card-purchase-cat');
  const respSelect = document.getElementById('card-purchase-resp');

  // Limpa formulário
  if (descInput) descInput.value = '';
  if (totalInput) totalInput.value = '';
  if (installmentValInput) installmentValInput.value = '';
  if (installmentsSelect) installmentsSelect.value = '1';
  if (recCheckbox) recCheckbox.checked = false;
  if (catSelect) catSelect.value = 'Outros';
  if (respSelect) respSelect.value = 'Casa';
  if (dateInput) dateInput.value = new Date().toISOString().split('T')[0];

  // Popula seletor de cartões
  if (cardSelect && dbState && Array.isArray(dbState.cards)) {
    let cardOptions = '';
    const activeCards = dbState.cards.filter((c) => c.status === 'ativo');
    const pausedCards = dbState.cards.filter((c) => c.status === 'pausado');

    if (activeCards.length > 0) {
      cardOptions += `<optgroup label="Cartões Ativos (Fluxo Mensal)">`;
      activeCards.forEach((c) => {
        cardOptions += `<option value="${c.id}">💳 ${c.nome} (${c.titular})</option>`;
      });
      cardOptions += `</optgroup>`;
    }

    if (pausedCards.length > 0) {
      cardOptions += `<optgroup label="Cartões no Cofre (Pausados)">`;
      pausedCards.forEach((c) => {
        cardOptions += `<option value="${c.id}">🔒 ${c.nome} (${c.titular})</option>`;
      });
      cardOptions += `</optgroup>`;
    }

    cardSelect.innerHTML = cardOptions;
    if (preferredCardId) {
      cardSelect.value = preferredCardId;
    } else if (activeCards.length > 0) {
      cardSelect.value = activeCards[0].id;
    }
  }

  // Popula seletor de meses de início
  if (monthSelect) {
    let monthOptions = '';
    const currIdx = MONTHS_LIST.findIndex((m) => m.id === currentMonth);
    const startIdx = currIdx >= 0 ? currIdx : 0;
    
    // Meses a partir do atual até o fim da lista e adiante
    MONTHS_LIST.slice(startIdx).forEach((m) => {
      monthOptions += `<option value="${m.id}">${m.label}</option>`;
    });
    monthSelect.innerHTML = monthOptions;
    monthSelect.value = currentMonth;
  }

  onCardPurchaseDateOrCardChange();
  syncRecurrenceEndSelectors('card-purchase-rec-mes', 'card-purchase-rec-ano', monthSelect?.value || currentMonth, true);
  onCardPurchaseRecorrenteToggle();
  modal.classList.remove('hidden');
};

/**
 * Atualiza sugestão de mês da fatura e exibe fechamento/vencimento do cartão selecionado
 */
window.onCardPurchaseDateOrCardChange = function() {
  const cardId = document.getElementById('card-purchase-card')?.value;
  const purchaseDate = document.getElementById('card-purchase-date')?.value;
  const monthSelect = document.getElementById('card-purchase-start-month');
  const hintEl = document.getElementById('card-purchase-cycle-hint');
  const card = (dbState?.cards || []).find((c) => c.id === cardId);

  if (hintEl) {
    if (card && (card.diaFechamento || card.diaVencimento)) {
      const parts = [];
      if (card.diaFechamento) parts.push(`Fechamento: dia ${card.diaFechamento}`);
      if (card.diaVencimento) parts.push(`Vencimento: dia ${card.diaVencimento}`);
      let cycleMsg = parts.join(' • ');

      if (card.diaFechamento && purchaseDate && purchaseDate.includes('-')) {
        const [pYear, pMonth, pDayStr] = purchaseDate.split('-');
        const pDay = parseInt(pDayStr, 10);
        const baseMonth = `${pYear}-${pMonth}`;
        const suggestedMonth = pDay >= card.diaFechamento ? getNextMonthString(baseMonth, 1) : baseMonth;
        if (monthSelect) {
          const hasOption = Array.from(monthSelect.options).some((o) => o.value === suggestedMonth);
          if (hasOption) {
            monthSelect.value = suggestedMonth;
          }
        }
        const mObj = getMonthById(suggestedMonth);
        if (pDay >= card.diaFechamento) {
          cycleMsg += ` (compra após fechamento → fatura de ${mObj ? mObj.short : suggestedMonth})`;
        }
      }

      hintEl.textContent = cycleMsg;
      hintEl.classList.remove('hidden');
    } else {
      hintEl.classList.add('hidden');
    }
  }

  syncRecurrenceEndSelectors('card-purchase-rec-mes', 'card-purchase-rec-ano', monthSelect?.value || currentMonth, false);
  updateCardPurchasePreview();
};

/**
 * Fecha o modal de compra no cartão
 */
window.closeCardPurchaseModal = function() {
  const modal = document.getElementById('modal-card-purchase');
  if (modal) modal.classList.add('hidden');
};

/**
 * Ouvinte para quando o valor total é alterado
 */
window.onCardPurchaseTotalChange = function() {
  if (document.getElementById('card-purchase-recorrente')?.checked) {
    updateCardPurchasePreview();
    return;
  }
  const totalVal = parseDecimalBR(document.getElementById('card-purchase-total')?.value || '');
  const qty = parseInt(document.getElementById('card-purchase-installments')?.value || '1', 10);
  const partInput = document.getElementById('card-purchase-installment-val');

  if (partInput && !isNaN(totalVal) && totalVal > 0 && qty > 0) {
    partInput.value = (totalVal / qty).toFixed(2);
  }
  updateCardPurchasePreview();
};

/**
 * Ouvinte para quando a quantidade de parcelas é alterada
 */
window.onCardPurchaseInstallmentsChange = function() {
  const totalVal = parseDecimalBR(document.getElementById('card-purchase-total')?.value || '');
  const qty = parseInt(document.getElementById('card-purchase-installments')?.value || '1', 10);
  const partInput = document.getElementById('card-purchase-installment-val');
  const totalInput = document.getElementById('card-purchase-total');

  if (!isNaN(totalVal) && totalVal > 0 && qty > 0) {
    if (partInput) partInput.value = (totalVal / qty).toFixed(2);
  } else if (partInput && partInput.value) {
    const partVal = parseDecimalBR(partInput.value);
    if (!isNaN(partVal) && partVal > 0 && totalInput) {
      totalInput.value = (partVal * qty).toFixed(2);
    }
  }
  updateCardPurchasePreview();
};

/**
 * Ouvinte para quando o valor da parcela é digitado manualmente
 */
window.onCardPurchaseInstallmentValChange = function() {
  const partVal = parseDecimalBR(document.getElementById('card-purchase-installment-val')?.value || '');
  const qty = parseInt(document.getElementById('card-purchase-installments')?.value || '1', 10);
  const totalInput = document.getElementById('card-purchase-total');

  if (totalInput && !isNaN(partVal) && partVal > 0 && qty > 0) {
    totalInput.value = (partVal * qty).toFixed(2);
  }
  updateCardPurchasePreview();
};

/**
 * Atualiza o texto de pré-visualização da compra parcelada ou recorrente
 */
window.updateCardPurchasePreview = function() {
  const previewEl = document.getElementById('card-purchase-preview-text');
  if (!previewEl) return;

  const cardId = document.getElementById('card-purchase-card')?.value;
  const totalVal = parseDecimalBR(document.getElementById('card-purchase-total')?.value || '');
  const isRec = !!document.getElementById('card-purchase-recorrente')?.checked;
  const startMonth = document.getElementById('card-purchase-start-month')?.value || currentMonth;

  const card = (dbState?.cards || []).find((c) => c.id === cardId);
  const cardName = card ? card.nome : 'Cartão';

  const startMonthObj = buildMonthObject(startMonth);
  const startMonthLabel = startMonthObj ? startMonthObj.short : startMonth;

  if (isRec) {
    const recMes = document.getElementById('card-purchase-rec-mes')?.value || '12';
    const recAno = document.getElementById('card-purchase-rec-ano')?.value || startMonth.split('-')[0];
    const endMonth = `${recAno}-${recMes}`;
    const range = getRecurrenceMonthRange(startMonth, endMonth);
    if (!range.valid) {
      previewEl.innerHTML = range.reason === 'too_many'
        ? `<span class="text-rose-600 font-bold">O limite máximo de recorrência é de 60 meses.</span>`
        : `<span class="text-rose-600 font-bold">Escolha um Mês/Ano final igual ou posterior a ${startMonthLabel}.</span>`;
      return;
    }
    const endMonthObj = buildMonthObject(endMonth);
    const endMonthLabel = endMonthObj ? endMonthObj.short : endMonth;
    const descVal = document.getElementById('card-purchase-desc')?.value.trim() || '';
    const dupCheck = descVal
      ? findRecurringDuplicatesInMonths(range.months, { tipo: 'despesa', descricao: descVal, formaPagamento: cardId })
      : { existingMonths: [], newMonths: range.months };
    let dupWarningHtml = '';
    if (dupCheck.existingMonths.length > 0) {
      const existingList = formatMonthsPreviewList(dupCheck.existingMonths);
      dupWarningHtml = dupCheck.newMonths.length === 0
        ? `<span class="block mt-1 text-rose-600 font-bold"><i class="fa-solid fa-triangle-exclamation mr-1"></i>Já existe "${escapeHTML(descVal)}" neste cartão em todos os meses deste período (${existingList}).</span>`
        : `<span class="block mt-1 text-amber-700 font-semibold"><i class="fa-solid fa-triangle-exclamation mr-1"></i>Já existe em ${dupCheck.existingMonths.length} mês(es) (${existingList}) — eles serão pulados para não duplicar.</span>`;
    }
    if (isNaN(totalVal) || totalVal <= 0) {
      previewEl.innerHTML = `Valor recorrente cobrado por <strong>${range.count} ${range.count === 1 ? 'mês' : 'meses'}</strong> (de <strong>${startMonthLabel}</strong> até <strong>${endMonthLabel}</strong>) na fatura do <strong>${escapeHTML(cardName)}</strong>.${dupWarningHtml}`;
      return;
    }
    const sumTotal = Math.round(totalVal * range.count * 100) / 100;
    previewEl.innerHTML = `Valor recorrente de <strong>${formatBRL(totalVal)}/mês</strong> cobrado por <strong>${range.count} ${range.count === 1 ? 'mês' : 'meses'}</strong> (de <strong>${startMonthLabel}</strong> até <strong>${endMonthLabel}</strong> • total ${formatBRL(sumTotal)}) na fatura do <strong>${escapeHTML(cardName)}</strong>.${dupWarningHtml}`;
    return;
  }

  const qty = parseInt(document.getElementById('card-purchase-installments')?.value || '1', 10);
  const partVal = parseDecimalBR(document.getElementById('card-purchase-installment-val')?.value || '');

  if (isNaN(totalVal) || totalVal <= 0) {
    previewEl.innerHTML = 'Informe o valor total ou o valor parcelado para visualizar a projeção.';
    return;
  }

  if (qty <= 1) {
    previewEl.innerHTML = `Será lançada <strong>1x de ${formatBRL(totalVal)}</strong> no mês de <strong>${startMonthLabel}</strong> na fatura do <strong>${escapeHTML(cardName)}</strong>.`;
  } else {
    const endMonth = getNextMonthString(startMonth, qty - 1);
    const endMonthObj = getMonthById(endMonth) || buildMonthObject(endMonth);
    const endMonthLabel = endMonthObj ? endMonthObj.short : endMonth;

    previewEl.innerHTML = `Serão adicionadas <strong>${qty} parcelas</strong> de <strong>${formatBRL(partVal)}</strong> (Total: ${formatBRL(totalVal)}) cobradas de <strong>${startMonthLabel}</strong> até <strong>${endMonthLabel}</strong> na fatura do <strong>${escapeHTML(cardName)}</strong>.`;
  }
};

/**
 * Salva a compra parcelada ou recorrente e adiciona aos meses correspondentes
 */
window.handleSaveCardPurchase = function(e) {
  e.preventDefault();
  if (isSavingCardPurchase) return;

  const cardId = document.getElementById('card-purchase-card')?.value;
  const descricao = document.getElementById('card-purchase-desc')?.value.trim();
  const valorTotal = parseDecimalBR(document.getElementById('card-purchase-total')?.value || '');
  const isRec = !!document.getElementById('card-purchase-recorrente')?.checked;
  const parcelas = parseInt(document.getElementById('card-purchase-installments')?.value || '1', 10);
  const valorParcela = parseDecimalBR(document.getElementById('card-purchase-installment-val')?.value || '');
  const startMonth = document.getElementById('card-purchase-start-month')?.value || currentMonth;
  const dataCompra = document.getElementById('card-purchase-date')?.value || new Date().toISOString().split('T')[0];
  const categoria = document.getElementById('card-purchase-cat')?.value || 'Cartão de Crédito';
  const responsavel = document.getElementById('card-purchase-resp')?.value || 'Casa';

  if (!cardId) {
    showToast('Selecione o cartão de crédito!', 'warning');
    return;
  }
  if (!descricao) {
    showToast('Informe a descrição da compra!', 'warning');
    return;
  }
  if (isNaN(valorTotal) || valorTotal <= 0) {
    showToast(isRec ? 'Informe um valor mensal válido!' : 'Informe um valor total válido!', 'warning');
    return;
  }

  const card = (dbState?.cards || []).find((c) => c.id === cardId);
  const cardName = card ? card.nome : 'Cartão';
  const dueDay = card && card.diaVencimento ? card.diaVencimento : 10;
  const baseTs = Date.now();

  if (isRec) {
    const recMes = document.getElementById('card-purchase-rec-mes')?.value || '12';
    const recAno = document.getElementById('card-purchase-rec-ano')?.value || startMonth.split('-')[0];
    const endMonth = `${recAno}-${recMes}`;
    const range = getRecurrenceMonthRange(startMonth, endMonth);
    if (!range.valid) {
      showToast(
        range.reason === 'too_many'
          ? 'O limite máximo para recorrência é de 60 meses.'
          : 'O mês/ano final da recorrência deve ser igual ou posterior ao mês de início!',
        'warning'
      );
      return;
    }

    const dupCheck = findRecurringDuplicatesInMonths(range.months, {
      tipo: 'despesa',
      descricao,
      formaPagamento: cardId
    });
    if (dupCheck.existingMonths.length > 0) {
      const existingList = formatMonthsPreviewList(dupCheck.existingMonths);
      if (dupCheck.newMonths.length === 0) {
        showToast(
          `"${descricao}" já está lançado no ${cardName} em todos os meses deste período (${existingList}). Edite no Extrato se quiser alterar o valor.`,
          'warning'
        );
        return;
      }
      const proceed = confirm(
        `"${descricao}" já existe no ${cardName} em ${dupCheck.existingMonths.length} mês(es) (${existingList}).\n\nDeseja pular os meses já existentes e lançar apenas nos ${dupCheck.newMonths.length} mês(es) restantes sem duplicar?`
      );
      if (!proceed) return;
    }

    isSavingCardPurchase = true;
    try {
      const monthsToCreate = dupCheck.newMonths;
      const recorrenciaId = `rec_card_${cardId}_${baseTs}`;
      monthsToCreate.forEach((targetMonth, i) => {
        const dueDateStr = buildDateForMonth(targetMonth, dueDay);
        dbState.transactions.push({
          id: `tx_card_rec_${baseTs}_${i + 1}`,
          tipo: 'despesa',
          status: 'pendente',
          valor: valorTotal,
          mes: targetMonth,
          data: dataCompra,
          dataVencimento: dueDateStr,
          descricao: descricao,
          categoria: categoria,
          responsavel: responsavel,
          formaPagamento: cardId,
          lancadoPor: currentUser,
          parcelasTotal: 1,
          parcelaAtual: 1,
          recorrente: true,
          recorrenciaId: recorrenciaId,
          recorrenciaAte: endMonth
        });
      });

      ensureMonthsSetup();
      initMonthsSelector();
      saveDatabase(currentUser);
      closeCardPurchaseModal();

      const endObj = buildMonthObject(endMonth);
      const skippedNote = dupCheck.existingMonths.length > 0 ? ` (${dupCheck.existingMonths.length} já existente(s) pulado(s))` : '';
      showToast(`Valor recorrente "${descricao}" (${formatBRL(valorTotal)}/mês • ${monthsToCreate.length} ${monthsToCreate.length === 1 ? 'mês' : 'meses'} até ${endObj ? endObj.short : endMonth}) adicionado ao ${cardName}${skippedNote}! 💳`, 'success');
    } finally {
      setTimeout(() => { isSavingCardPurchase = false; }, 300);
    }
    return;
  }

  if (isNaN(valorParcela) || valorParcela <= 0) {
    showToast('Informe um valor de parcela válido!', 'warning');
    return;
  }

  isSavingCardPurchase = true;
  try {
    const purchaseGroupId = 'compra_card_' + baseTs;

    // Adiciona cada parcela aos meses correspondentes a partir do mês inicial
    for (let i = 0; i < parcelas; i++) {
      const targetMonth = getNextMonthString(startMonth, i);
      const dueDateStr = buildDateForMonth(targetMonth, dueDay);
      const pTx = {
        id: `tx_card_${baseTs}_${i + 1}`,
        tipo: 'despesa',
        status: 'pendente', // Todas as contas iniciam pendentes para previsão orçamentária
        valor: valorParcela,
        mes: targetMonth,
        data: dataCompra,
        dataVencimento: dueDateStr,
        descricao: parcelas > 1 ? `${descricao} (${i + 1}/${parcelas})` : descricao,
        categoria: categoria,
        responsavel: responsavel,
        formaPagamento: cardId,
        lancadoPor: currentUser,
        parcelasTotal: parcelas,
        parcelaAtual: i + 1,
        parcelaId: purchaseGroupId,
        recorrente: false
      };
      dbState.transactions.push(pTx);
    }

    ensureMonthsSetup();
    initMonthsSelector();
    saveDatabase(currentUser);
    closeCardPurchaseModal();

    showToast(`Compra "${descricao}" em ${parcelas}x de ${formatBRL(valorParcela)} adicionada ao ${cardName} nos próximos meses! 💳`, 'success');
  } finally {
    setTimeout(() => { isSavingCardPurchase = false; }, 300);
  }
};


// ============================================================
// MODAL: AJUSTAR FATURA MANUALMENTE
// ============================================================

function openInvoiceEditModal(cardId, targetMonth = null) {
  const modal = document.getElementById('modal-edit-invoice');
  if (!modal) return;

  const month = targetMonth || currentMonth;
  const card = dbState?.cards?.find((c) => c.id === cardId);
  if (!card) return;

  // Garante que o seletor de meses contenha todos os meses atuais do MONTHS_LIST
  const monthSelect = document.getElementById('edit-invoice-month');
  if (monthSelect) {
    monthSelect.innerHTML = MONTHS_LIST.map((m) => `<option value="${m.id}">${m.label}</option>`).join('');
    monthSelect.value = month;
  }

  document.getElementById('edit-invoice-card-id').value = cardId;

  // Atualizar Banner do Cartão
  document.getElementById('edit-invoice-card-name').textContent = card.nome;
  document.getElementById('edit-invoice-card-sub').textContent = `Titular: ${card.titular} • Status: ${card.status === 'ativo' ? '🟢 Ativo' : '🟠 Pausado no Cofre'}`;
  document.getElementById('edit-invoice-card-color-dot').style.backgroundColor = card.cor || '#4f46e5';

  // Exibir aviso se o cartão estiver pausado no Cofre
  const pausedWarn = document.getElementById('edit-invoice-paused-warning');
  if (pausedWarn) {
    if (card.status === 'pausado') pausedWarn.classList.remove('hidden');
    else pausedWarn.classList.add('hidden');
  }

  // Obter valor atual da fatura neste mês
  updateInvoiceModalValues(cardId, month);

  // Reset Opção de Repetir
  const repeatChk = document.getElementById('edit-invoice-repeat-check');
  const repeatGrp = document.getElementById('edit-invoice-repeat-group');
  if (repeatChk) repeatChk.checked = false;
  if (repeatGrp) repeatGrp.classList.add('hidden');

  // Esconder grade de meses e restaurar texto do botão principal
  const gridContainer = document.getElementById('grid-all-invoices-container');
  if (gridContainer) gridContainer.classList.add('hidden');
  const toggleText = document.getElementById('grid-toggle-text');
  if (toggleText) toggleText.textContent = 'Ver / Ajustar Todas as Faturas Mês a Mês';
  const submitLabel = document.getElementById('btn-save-invoice-label');
  if (submitLabel) submitLabel.textContent = 'Salvar Valor da Fatura';

  modal.classList.remove('hidden');
}

function closeInvoiceEditModal() {
  const modal = document.getElementById('modal-edit-invoice');
  if (modal) modal.classList.add('hidden');
}

function onInvoiceMonthSelectChange() {
  const cardId = document.getElementById('edit-invoice-card-id').value;
  const month = document.getElementById('edit-invoice-month').value;
  updateInvoiceModalValues(cardId, month);
}

function updateInvoiceModalValues(cardId, month) {
  const currentTotal = getCardNetSummary(cardId, month).gross;

  const badge = document.getElementById('edit-invoice-current-badge');
  const valInput = document.getElementById('edit-invoice-val');

  if (badge) badge.textContent = `Atual: ${formatBRL(currentTotal)}`;
  if (valInput) valInput.value = currentTotal > 0 ? formatInputDecimalBR(currentTotal) : '';
}

function toggleRepeatMonthsInput(checked) {
  const grp = document.getElementById('edit-invoice-repeat-group');
  if (grp) {
    if (checked) grp.classList.remove('hidden');
    else grp.classList.add('hidden');
  }
}

function toggleAllMonthsInvoiceGrid() {
  const container = document.getElementById('grid-all-invoices-container');
  const toggleText = document.getElementById('grid-toggle-text');
  const submitLabel = document.getElementById('btn-save-invoice-label');
  const cardId = document.getElementById('edit-invoice-card-id').value;
  if (!container) return;

  if (container.classList.contains('hidden')) {
    container.classList.remove('hidden');
    if (toggleText) toggleText.textContent = 'Ocultar Grade de Faturas';
    if (submitLabel) submitLabel.textContent = 'Salvar Faturas da Grade';
    renderAllMonthsGrid(cardId);
  } else {
    container.classList.add('hidden');
    if (toggleText) toggleText.textContent = 'Ver / Ajustar Todas as Faturas Mês a Mês';
    if (submitLabel) submitLabel.textContent = 'Salvar Valor da Fatura';
  }
}

function renderAllMonthsGrid(cardId) {
  const listEl = document.getElementById('grid-all-invoices-list');
  if (!listEl) return;

  let html = '';
  MONTHS_LIST.forEach((m) => {
    const total = getCardNetSummary(cardId, m.id).gross;

    html += `
      <div class="flex items-center justify-between p-2 rounded-xl bg-white border border-slate-200">
        <span class="text-xs font-semibold text-slate-700">${m.label}</span>
        <div class="relative w-32">
          <span class="absolute inset-y-0 left-0 pl-2 flex items-center pointer-events-none text-slate-400 font-bold text-xs">R$</span>
          <input type="text" inputmode="decimal" data-month="${m.id}" data-original-total="${total.toFixed(2)}" value="${total > 0 ? formatInputDecimalBR(total) : ''}" placeholder="0,00" class="grid-month-invoice-input w-full pl-7 pr-2 py-1 text-xs font-bold text-slate-900 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500">
        </div>
      </div>
    `;
  });
  listEl.innerHTML = html;
}

/**
 * Helper único que aplica o valor exato de fatura de um cartão em um mês específico
 * removendo qualquer despesa anterior vinculada àquele cartão (inclusive com formaPagamento antiga)
 * e preservando o status pago se a fatura já estava paga.
 */
function applyCardInvoiceForMonth(card, targetMonth, newVal, parcelMeta = null) {
  const cardId = card.id;
  const existingCardTxs = dbState.transactions.filter(
    (t) => t.mes === targetMonth && t.tipo === 'despesa' && (t.formaPagamento === cardId || getLinkedCardId(t) === cardId)
  );
  const wasAllPaid = existingCardTxs.length > 0 && existingCardTxs.every((t) => t.status === 'pago' || t.status === 'recebido');
  const prevPaidAt = wasAllPaid ? (existingCardTxs[0].paidAt || existingCardTxs[0].data) : null;

  // Remove todas as despesas anteriores deste cartão neste mês específico
  dbState.transactions = dbState.transactions.filter(
    (t) => !(t.mes === targetMonth && t.tipo === 'despesa' && (t.formaPagamento === cardId || getLinkedCardId(t) === cardId))
  );

  // Se o novo valor for maior que zero, cria o lançamento consolidado atualizado e vinculado ao cartão
  if (newVal > 0) {
    const dueDate = buildDateForMonth(targetMonth, card.diaVencimento || 10);
    const txObj = {
      id: `tx_fat_${cardId}_${targetMonth}_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      tipo: 'despesa',
      status: wasAllPaid ? 'pago' : 'pendente',
      valor: Math.round(newVal * 100) / 100,
      mes: targetMonth,
      data: dueDate,
      dataVencimento: dueDate,
      descricao: `Fatura ${card.nome}`,
      categoria: 'Cartão de Crédito',
      formaPagamento: cardId,
      responsavel: card.titular,
      lancadoPor: currentUser,
      parcelasTotal: parcelMeta ? parcelMeta.total : 1,
      parcelaAtual: parcelMeta ? parcelMeta.atual : 1
    };
    if (prevPaidAt) txObj.paidAt = prevPaidAt;
    dbState.transactions.push(txObj);
  }
}

function handleSaveManualInvoice(e) {
  e.preventDefault();

  // Se a grade de ajuste de todos os meses estiver aberta, salva TODOS os meses editados na grade!
  const gridContainer = document.getElementById('grid-all-invoices-container');
  if (gridContainer && !gridContainer.classList.contains('hidden')) {
    saveAllMonthsGridInvoices();
    return;
  }

  const cardId = document.getElementById('edit-invoice-card-id').value;
  const month = document.getElementById('edit-invoice-month').value;
  const rawValStr = (document.getElementById('edit-invoice-val')?.value || '').trim();
  const parsedVal = rawValStr === '' ? 0 : parseDecimalBR(rawValStr);
  const newVal = isNaN(parsedVal) ? 0 : Math.max(0, parsedVal);
  const repeat = document.getElementById('edit-invoice-repeat-check')?.checked;
  const repeatQty = parseInt(document.getElementById('edit-invoice-repeat-qty')?.value || '1', 10);

  const card = dbState?.cards?.find((c) => c.id === cardId);
  if (!card) return;

  const totalMonthsToApply = (repeat && repeatQty > 1) ? repeatQty : 1;

  for (let i = 0; i < totalMonthsToApply; i++) {
    const targetMonth = getNextMonthString(month, i);
    const parcelMeta = totalMonthsToApply > 1 ? { total: totalMonthsToApply, atual: i + 1 } : null;
    applyCardInvoiceForMonth(card, targetMonth, newVal, parcelMeta);
  }

  saveDatabase(currentUser);
  closeInvoiceEditModal();

  const monthObj = getMonthById(month);
  const monthName = monthObj ? monthObj.short : month;
  if (totalMonthsToApply > 1) {
    showToast(`Fatura de ${card.nome} atualizada para ${formatBRL(newVal)} em ${totalMonthsToApply} meses (refletido no Extrato)!`, 'success');
  } else {
    showToast(`Fatura de ${card.nome} alterada para ${formatBRL(newVal)} em ${monthName} (refletido no Extrato)!`, 'success');
  }
}

// ============================================================
// ADIANTAMENTO DE FATURA COM SOBRA DO MÊS
// ============================================================

function getAvailableLeftoverForAdvance(sourceMonthId = currentMonth) {
  const cum = getCumulativeFinancialState(sourceMonthId);
  const useCumulative = !!(cum && cum.enabled && !cum.isBeforeStart);
  const leftover = useCumulative ? cum.saldoAcumuladoFinal : cum.saldoProprio;
  return {
    leftover: Math.round((leftover || 0) * 100) / 100,
    monthOwnBalance: Math.round((cum.saldoProprio || 0) * 100) / 100,
    useCumulative,
    carryIn: Math.round((cum.saldoAcumuladoAnterior || 0) * 100) / 100
  };
}

function renderModalAdvanceHistory(sourceMonthId) {
  const wrap = document.getElementById('adv-modal-history');
  const list = document.getElementById('adv-modal-history-list');
  if (!wrap || !list) return;

  const sent = (dbState?.transactions || []).filter(
    (tx) => tx.mes === sourceMonthId && tx.tipo === 'despesa' && tx.adiantamentoRole === 'origem'
  );
  if (sent.length === 0) {
    wrap.classList.add('hidden');
    list.innerHTML = '';
    return;
  }

  const cardMap = {};
  (dbState?.cards || []).forEach((c) => { cardMap[c.id] = c.nome; });

  list.innerHTML = sent.map((tx) => {
    const cName = cardMap[tx.adiantamentoCartaoId] || 'Cartão';
    const dstObj = tx.adiantamentoMesDestino ? buildMonthObject(tx.adiantamentoMesDestino) : null;
    return `
      <div class="flex items-center justify-between gap-2 bg-slate-50 border border-slate-200/80 rounded-xl px-3 py-2 text-xs">
        <div class="min-w-0">
          <span class="font-bold text-slate-800">${escapeHTML(cName)}</span>
          <span class="text-slate-500 ml-1">→ ${dstObj ? dstObj.short : (tx.adiantamentoMesDestino || '')}</span>
        </div>
        <div class="flex items-center gap-2 flex-shrink-0">
          <span class="font-bold font-mono text-teal-700">${formatBRL(tx.valor)}</span>
          <button type="button" onclick="revertAdvanceInvoice('${tx.adiantamentoId}')" class="w-6 h-6 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition flex items-center justify-center" title="Desfazer adiantamento">
            <i class="fa-solid fa-trash text-[10px]"></i>
          </button>
        </div>
      </div>
    `;
  }).join('');
  wrap.classList.remove('hidden');
}

function openAdvanceInvoiceModal(preselectedCardId = null, preselectedTargetMonth = null) {
  if (!dbState) return;
  const modal = document.getElementById('modal-advance-invoice');
  if (!modal) return;

  const activeCards = (dbState.cards || []).filter((c) => c.status === 'ativo');
  if (activeCards.length === 0) {
    showToast('Cadastre pelo menos um cartão ativo para adiantar faturas.', 'warning');
    return;
  }

  const cardSelect = document.getElementById('adv-card-select');
  cardSelect.innerHTML = activeCards.map((c) => `<option value="${c.id}">${escapeHTML(c.nome)} (${escapeHTML(c.titular || 'Casa')})</option>`).join('');
  if (preselectedCardId && activeCards.some((c) => c.id === preselectedCardId)) {
    cardSelect.value = preselectedCardId;
  }

  const targetMonthSelect = document.getElementById('adv-target-month');
  const nextMonthId = getNextMonthString(currentMonth, 1);
  const futureMonths = [];
  for (let i = 1; i <= 12; i++) {
    futureMonths.push(getNextMonthString(currentMonth, i));
  }
  targetMonthSelect.innerHTML = futureMonths.map((mId) => {
    const obj = buildMonthObject(mId);
    const label = mId === nextMonthId ? `${obj.label} (Próximo mês)` : obj.label;
    return `<option value="${mId}">${label}</option>`;
  }).join('');
  if (preselectedTargetMonth && futureMonths.includes(preselectedTargetMonth)) {
    targetMonthSelect.value = preselectedTargetMonth;
  } else {
    targetMonthSelect.value = nextMonthId;
  }

  const srcObj = buildMonthObject(currentMonth);
  const srcLabelEl = document.getElementById('adv-source-month-label');
  if (srcLabelEl) srcLabelEl.textContent = srcObj.label;

  const leftoverInfo = getAvailableLeftoverForAdvance(currentMonth);
  const leftoverValEl = document.getElementById('adv-leftover-value');
  if (leftoverValEl) {
    leftoverValEl.textContent = formatBRL(leftoverInfo.leftover);
    leftoverValEl.className = `text-lg font-bold font-display ${leftoverInfo.leftover > 0 ? 'text-teal-900' : 'text-amber-700'}`;
  }
  const leftoverSubEl = document.getElementById('adv-leftover-sub');
  if (leftoverSubEl) {
    leftoverSubEl.textContent = leftoverInfo.useCumulative
      ? `Saldo do mês: ${formatBRL(leftoverInfo.monthOwnBalance)} • Acumulado anterior: ${formatBRL(leftoverInfo.carryIn)}`
      : `Receita líquida menos contas e cartões de ${srcObj.short}`;
  }
  const noLeftoverAlert = document.getElementById('adv-no-leftover-alert');
  if (noLeftoverAlert) {
    noLeftoverAlert.classList.toggle('hidden', leftoverInfo.leftover > 0);
  }

  const amountInput = document.getElementById('adv-amount-input');
  if (amountInput) amountInput.value = '';

  const dateInput = document.getElementById('adv-date-input');
  if (dateInput) {
    const todayIso = new Date().toISOString().split('T')[0];
    dateInput.value = todayIso.startsWith(currentMonth) ? todayIso : buildDateForMonth(currentMonth, new Date().getDate());
  }

  const statusSelect = document.getElementById('adv-status-select');
  if (statusSelect) statusSelect.value = 'pago';

  const noteInput = document.getElementById('adv-note-input');
  if (noteInput) noteInput.value = '';

  renderModalAdvanceHistory(currentMonth);
  updateAdvanceModalPreview();
  modal.classList.remove('hidden');
}

function closeAdvanceInvoiceModal() {
  const modal = document.getElementById('modal-advance-invoice');
  if (modal) modal.classList.add('hidden');
}

function fillAdvanceAmount(mode) {
  const cardId = document.getElementById('adv-card-select')?.value;
  const targetMonth = document.getElementById('adv-target-month')?.value;
  const amountInput = document.getElementById('adv-amount-input');
  if (!cardId || !targetMonth || !amountInput) return;

  const leftover = Math.max(0, getAvailableLeftoverForAdvance(currentMonth).leftover);
  const netInvoice = getCardNetSummary(cardId, targetMonth).net;

  let val = 0;
  if (mode === 'all_leftover') {
    val = netInvoice > 0 ? Math.min(leftover, netInvoice) : leftover;
  } else if (mode === 'half_leftover') {
    val = Math.round((leftover / 2) * 100) / 100;
  } else if (mode === 'pay_invoice') {
    val = netInvoice;
  }

  amountInput.value = val > 0 ? val.toFixed(2) : '';
  updateAdvanceModalPreview();
}

function updateAdvanceModalPreview() {
  const cardId = document.getElementById('adv-card-select')?.value;
  const targetMonth = document.getElementById('adv-target-month')?.value;
  const amount = Math.max(0, parseFloat(document.getElementById('adv-amount-input')?.value) || 0);
  if (!cardId || !targetMonth) return;

  const card = (dbState?.cards || []).find((c) => c.id === cardId);
  const srcObj = buildMonthObject(currentMonth);
  const dstObj = buildMonthObject(targetMonth);
  const summary = getCardNetSummary(cardId, targetMonth);
  const leftoverInfo = getAvailableLeftoverForAdvance(currentMonth);

  const targetCardEl = document.getElementById('adv-target-card-label');
  const targetMonthEl = document.getElementById('adv-target-month-label');
  const targetNetEl = document.getElementById('adv-target-net-value');
  const targetBreakEl = document.getElementById('adv-target-breakdown');

  if (targetCardEl) targetCardEl.textContent = card ? card.nome : 'Cartão';
  if (targetMonthEl) targetMonthEl.textContent = dstObj.short;
  if (targetNetEl) targetNetEl.textContent = formatBRL(summary.net);
  if (targetBreakEl) {
    const parts = [`Bruto: ${formatBRL(summary.gross)}`];
    if (summary.deductions > 0) parts.push(`Terceiros: -${formatBRL(summary.deductions)}`);
    if (summary.advances > 0) parts.push(`Já adiantado: -${formatBRL(summary.advances)}`);
    if (summary.cardTxs.length === 0) {
      targetBreakEl.textContent = 'Nenhuma compra lançada nesta fatura ainda.';
    } else {
      targetBreakEl.textContent = parts.join(' • ');
    }
  }

  const srcAfter = Math.round((leftoverInfo.leftover - amount) * 100) / 100;
  const dstAfter = Math.max(0, Math.round((summary.net - amount) * 100) / 100);

  const impactSrcLbl = document.getElementById('adv-impact-src-label');
  const impactDstLbl = document.getElementById('adv-impact-dst-label');
  const impactSrcAfter = document.getElementById('adv-impact-src-after');
  const impactDstAfter = document.getElementById('adv-impact-dst-after');
  const impactNote = document.getElementById('adv-impact-note');

  if (impactSrcLbl) impactSrcLbl.textContent = srcObj.short;
  if (impactDstLbl) impactDstLbl.textContent = dstObj.short;
  if (impactSrcAfter) {
    impactSrcAfter.textContent = formatBRL(srcAfter);
    impactSrcAfter.className = `font-bold font-mono ${srcAfter < 0 ? 'text-rose-600' : 'text-emerald-700'}`;
  }
  if (impactDstAfter) {
    impactDstAfter.textContent = dstAfter === 0 && amount > 0 ? 'R$ 0,00 (Quitada!)' : formatBRL(dstAfter);
    impactDstAfter.className = `font-bold font-mono ${dstAfter === 0 && amount > 0 ? 'text-teal-700' : 'text-slate-900'}`;
  }

  if (impactNote) {
    if (amount > 0 && srcAfter < 0) {
      impactNote.textContent = `Atenção: o valor supera a sobra disponível de ${srcObj.short} em ${formatBRL(Math.abs(srcAfter))}.`;
      impactNote.classList.remove('hidden');
    } else if (amount > 0 && summary.net > 0 && amount > summary.net) {
      impactNote.textContent = `Atenção: o valor supera a fatura restante atual em ${formatBRL(amount - summary.net)}. O crédito ficará registrado na fatura.`;
      impactNote.classList.remove('hidden');
    } else {
      impactNote.classList.add('hidden');
      impactNote.textContent = '';
    }
  }
}

function handleSaveAdvanceInvoice(e) {
  e.preventDefault();
  if (!dbState) return;

  const cardId = document.getElementById('adv-card-select')?.value;
  const targetMonth = document.getElementById('adv-target-month')?.value;
  const amount = Math.round((parseFloat(document.getElementById('adv-amount-input')?.value) || 0) * 100) / 100;
  const dateStr = document.getElementById('adv-date-input')?.value || buildDateForMonth(currentMonth, new Date().getDate());
  const status = document.getElementById('adv-status-select')?.value || 'pago';
  const note = (document.getElementById('adv-note-input')?.value || '').trim();

  if (!cardId || !targetMonth || amount <= 0) {
    showToast('Informe um cartão, mês e valor válido maior que zero.', 'warning');
    return;
  }

  const card = (dbState.cards || []).find((c) => c.id === cardId);
  if (!card) {
    showToast('Cartão não encontrado.', 'error');
    return;
  }

  const srcObj = buildMonthObject(currentMonth);
  const dstObj = buildMonthObject(targetMonth);
  const advId = `adv_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const userName = currentUser || 'Casal';

  // 1. Saída no mês de origem (consome a sobra deste mês, sem entrar na fatura deste mês)
  const originTx = {
    id: `tx_${advId}_out`,
    adiantamentoId: advId,
    adiantamentoRole: 'origem',
    adiantamentoCartaoId: cardId,
    adiantamentoMesOrigem: currentMonth,
    adiantamentoMesDestino: targetMonth,
    tipo: 'despesa',
    descricao: `Adiantamento ${card.nome} (${dstObj.short})${note ? ' - ' + note : ''}`,
    valor: amount,
    mes: currentMonth,
    data: dateStr,
    vencimento: dateStr,
    categoria: 'Cartão de Crédito',
    responsavel: card.titular || 'Casa',
    formaPagamento: 'pix',
    status,
    lancadoPor: userName,
    observacao: note || `Adiantamento para fatura de ${dstObj.label}`
  };

  // 2. Crédito na fatura de destino (abate a fatura do cartão no mês escolhido sem afetar receita/terceiros)
  const targetDay = card.diaVencimento || 10;
  const targetDate = buildDateForMonth(targetMonth, targetDay);
  const destTx = {
    id: `tx_${advId}_in`,
    adiantamentoId: advId,
    adiantamentoRole: 'destino',
    adiantamentoCartaoId: cardId,
    adiantamentoMesOrigem: currentMonth,
    adiantamentoMesDestino: targetMonth,
    tipo: 'adiantamento_cartao',
    descricao: `Crédito Adiantamento (${srcObj.short})${note ? ' - ' + note : ''}`,
    valor: amount,
    mes: targetMonth,
    data: targetDate,
    vencimento: targetDate,
    categoria: 'Cartão de Crédito',
    responsavel: card.titular || 'Casa',
    formaPagamento: 'pix',
    status: 'pago',
    lancadoPor: userName,
    observacao: note || `Adiantado usando sobra de ${srcObj.label}`
  };

  dbState.transactions.push(originTx, destTx);
  saveDatabase(currentUser);
  closeAdvanceInvoiceModal();
  showToast(`Adiantamento de ${formatBRL(amount)} aplicado na fatura ${card.nome} de ${dstObj.short}!`, 'success');
}

function revertAdvanceInvoice(adiantamentoId) {
  if (!dbState || !adiantamentoId) return;
  const pair = (dbState.transactions || []).filter((t) => t.adiantamentoId === adiantamentoId);
  if (pair.length === 0) return;

  const sample = pair.find((t) => t.adiantamentoRole === 'origem') || pair[0];
  const card = (dbState.cards || []).find((c) => c.id === sample.adiantamentoCartaoId);
  const cardName = card ? card.nome : 'Cartão';
  const dstObj = sample.adiantamentoMesDestino ? buildMonthObject(sample.adiantamentoMesDestino) : null;

  if (!confirm(`Desfazer adiantamento de ${formatBRL(sample.valor)} para ${cardName}${dstObj ? ' (' + dstObj.short + ')' : ''}?\nIsso remove a saída do mês de origem e o crédito da fatura de destino.`)) {
    return;
  }

  dbState.transactions = dbState.transactions.filter((t) => t.adiantamentoId !== adiantamentoId);
  saveDatabase(currentUser);
  const modal = document.getElementById('modal-advance-invoice');
  if (modal && !modal.classList.contains('hidden')) {
    renderModalAdvanceHistory(currentMonth);
    const leftoverInfo = getAvailableLeftoverForAdvance(currentMonth);
    const leftoverValEl = document.getElementById('adv-leftover-value');
    if (leftoverValEl) leftoverValEl.textContent = formatBRL(leftoverInfo.leftover);
    updateAdvanceModalPreview();
  }
  showToast('Adiantamento desfeito! Os dois meses foram atualizados.', 'info');
}

function saveAllMonthsGridInvoices() {
  const cardId = document.getElementById('edit-invoice-card-id').value;
  const card = dbState?.cards?.find((c) => c.id === cardId);
  if (!card) return;

  const inputs = document.querySelectorAll('.grid-month-invoice-input');
  let changedMonthsCount = 0;

  inputs.forEach((input) => {
    const targetMonth = input.dataset.month;
    const originalTotal = parseFloat(input.dataset.originalTotal || '0') || 0;
    const rawStr = (input.value || '').trim();
    const parsed = rawStr === '' ? 0 : parseDecimalBR(rawStr);
    const val = isNaN(parsed) ? 0 : Math.max(0, parsed);

    // Só sobrescreve meses cujo valor foi efetivamente alterado (preservando compras detalhadas dos meses intactos)
    if (Math.abs(val - originalTotal) >= 0.005) {
      applyCardInvoiceForMonth(card, targetMonth, val);
      changedMonthsCount++;
    }
  });

  saveDatabase(currentUser);
  closeInvoiceEditModal();

  if (changedMonthsCount > 0) {
    const pausedNote = card.status === 'pausado' ? ' (Cartão pausado no Cofre)' : ' e refletidas no Extrato!';
    showToast(`${changedMonthsCount} ${changedMonthsCount === 1 ? 'mês atualizado' : 'meses atualizados'} para ${card.nome}${pausedNote}`, 'success');
  } else {
    showToast(`Nenhum valor foi alterado na grade de ${card.nome}.`, 'info');
  }
}


// ============================================================
// 9. ABA 4: TERCEIROS & EMPRÉSTIMOS
// ============================================================

function renderThirdPartyTab() {
  if (!dbState) return;

  const cardMap = {};
  (dbState.cards || []).forEach((c) => { cardMap[c.id] = c.nome; });
  const cardIdSet = new Set(Object.keys(cardMap));

  const thirdPartyTxs = dbState.transactions.filter(
    (tx) =>
      tx.mes === currentMonth &&
      (tx.tipo === 'terceiros' || (tx.categoria && tx.categoria.includes('Terceiros')) || tx.responsavel === 'Terceiros')
  );

  // Novo cálculo de Terceiros:
  // 1) somaReceita: lançamentos que somam na Receita Líquida Real
  // 2) abatidoCartao: lançamentos que abatem compra no cartão de terceiro
  // 3) comprasTerceiros: compras/despesas feitas para terceiros (cartão ou dinheiro)
  let somaReceita = 0;
  let abatidoCartao = 0;
  let comprasTerceiros = 0;

  thirdPartyTxs.forEach((tx) => {
    const val = parseFloat(tx.valor) || 0;
    if (tx.tipo === 'terceiros') {
      if (tx.terceiroModo === 'somar_receita') {
        somaReceita += val;
      } else if (tx.terceiroModo === 'abater_cartao') {
        abatidoCartao += val;
      } else {
        comprasTerceiros += val;
      }
    } else if (tx.tipo === 'receita') {
      somaReceita += val;
    } else if (tx.tipo === 'despesa') {
      comprasTerceiros += val;
    }
  });

  const saldoPendente = Math.max(0, comprasTerceiros - abatidoCartao);

  const recEl = document.getElementById('thirdparty-receivables');
  const offEl = document.getElementById('thirdparty-card-offsets');
  const payEl = document.getElementById('thirdparty-payables');
  const netEl = document.getElementById('thirdparty-net');

  if (recEl) recEl.textContent = formatBRL(somaReceita);
  if (offEl) offEl.textContent = formatBRL(abatidoCartao);
  if (payEl) payEl.textContent = formatBRL(comprasTerceiros);
  if (netEl) {
    netEl.textContent = comprasTerceiros > 0
      ? `Falta abater de terceiros: ${formatBRL(saldoPendente)}`
      : `Total creditado (Receita + Abat.): ${formatBRL(somaReceita + abatidoCartao)}`;
  }

  const container = document.getElementById('thirdparty-transactions-list');
  if (!container) return;

  if (thirdPartyTxs.length === 0) {
    container.innerHTML = `
      <div class="p-8 text-center text-slate-400 text-xs">
        Nenhuma movimentação de terceiros ou empréstimos neste mês.
      </div>
    `;
    return;
  }

  // Mapa de compras para exibir referência de abatimento
  const txById = {};
  (dbState.transactions || []).forEach((t) => { txById[t.id] = t; });

  let html = '';
  thirdPartyTxs.forEach((tx) => {
    const userEmoji = tx.lancadoPor === 'Victor' ? '🧔' : '👩';
    const isCardPurchaseForThird = tx.tipo === 'despesa' && cardIdSet.has(tx.formaPagamento);

    let modeBadge = '';
    let valueClass = 'text-blue-700';
    let valuePrefix = '';

    if (tx.tipo === 'terceiros' && tx.terceiroModo === 'somar_receita') {
      modeBadge = `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200"><i class="fa-solid fa-plus-circle text-[9px]"></i> Soma na Receita Líquida</span>`;
      valueClass = 'text-emerald-600';
      valuePrefix = '+';
    } else if (tx.tipo === 'terceiros' && tx.terceiroModo === 'abater_cartao') {
      const targetCardName = cardMap[tx.terceiroCartaoId] || cardMap[tx.formaPagamento] || 'Cartão';
      const linkedTx = tx.terceiroCompraId ? txById[tx.terceiroCompraId] : null;
      const linkedSuffix = linkedTx ? ` (${escapeHTML(linkedTx.descricao)})` : '';
      modeBadge = `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200"><i class="fa-solid fa-credit-card text-[9px]"></i> Abate ${escapeHTML(targetCardName)}${linkedSuffix}</span>`;
      valueClass = 'text-indigo-600';
      valuePrefix = '-';
    } else if (isCardPurchaseForThird) {
      const cName = cardMap[tx.formaPagamento] || 'Cartão';
      modeBadge = `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200"><i class="fa-solid fa-bag-shopping text-[9px]"></i> Compra no ${escapeHTML(cName)}</span>`;
      valueClass = 'text-rose-600';
    } else if (tx.tipo === 'receita') {
      modeBadge = `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">Receita</span>`;
      valueClass = 'text-emerald-600';
      valuePrefix = '+';
    } else {
      modeBadge = `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 text-slate-600 border border-slate-200">Controle Isolado</span>`;
    }

    const offsetQuickBtn = isCardPurchaseForThird
      ? `<button type="button" onclick="openOffsetThirdPartyPurchase('${tx.id}')" class="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 font-bold text-[11px] transition flex items-center gap-1" title="Registrar abatimento desta compra no cartão">
          <i class="fa-solid fa-minus-circle text-[10px]"></i>
          <span>Abater</span>
        </button>`
      : '';

    html += `
      <div class="py-3 px-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-slate-50 transition rounded-xl">
        <div class="min-w-0">
          <div class="flex items-center gap-2 flex-wrap">
            <p class="text-xs font-bold text-slate-800 truncate">${escapeHTML(tx.descricao)}</p>
            ${modeBadge}
          </div>
          <p class="text-[11px] text-slate-400 mt-0.5">
            Venc.: ${formatDateBr(getTransactionDueDate(tx))} • Lançado por ${userEmoji} ${tx.lancadoPor}
          </p>
        </div>
        <div class="flex items-center justify-end gap-2 flex-shrink-0">
          ${offsetQuickBtn}
          <span class="text-xs font-bold ${valueClass} font-mono">${valuePrefix}${formatBRL(tx.valor)}</span>
          <button type="button" onclick="openTransactionModal(null, '${tx.id}')" class="w-7 h-7 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 transition flex items-center justify-center" title="Editar">
            <i class="fa-solid fa-pen text-xs"></i>
          </button>
          <button type="button" onclick="confirmDeleteTransaction('${tx.id}')" class="w-7 h-7 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition flex items-center justify-center" title="Excluir">
            <i class="fa-solid fa-trash text-xs"></i>
          </button>
        </div>
      </div>
    `;
  });
  container.innerHTML = html;
}

/**
 * Abre o modal de Terceiros já pré-configurado para abater uma compra específica no cartão
 */
window.openOffsetThirdPartyPurchase = function(purchaseTxId) {
  const tx = (dbState?.transactions || []).find((t) => t.id === purchaseTxId);
  if (!tx) return;

  openTransactionModal('terceiros', null, {
    tipo: 'terceiros',
    terceiroModo: 'abater_cartao',
    terceiroCartaoId: tx.formaPagamento,
    terceiroCompraId: tx.id,
    valor: tx.valor,
    descricao: `Abatimento: ${tx.descricao}`,
    mes: tx.mes || currentMonth,
    data: getTransactionDueDate(tx),
    categoria: 'Terceiros / Empréstimos',
    responsavel: 'Terceiros',
    formaPagamento: 'pix',
    status: 'pago'
  });
};


// ============================================================
// 9.5 ABA: SIMULADOR DE COMPRA (DÉBITO & CRÉDITO PARCELADO)
// ============================================================

/**
 * Calcula a projeção completa mês a mês de uma lista de compras simuladas
 * Retorna: { months, totalSimulated, minSaldoMonth, negativeMonths, cardPeaks, limitWarnings }
 */
function computeSimulationProjection(items, estimateEmptyMonths = true, useCumulative = true) {
  const validItems = (items || []).filter((it) => it && !isNaN(it.valorTotal) && it.valorTotal > 0);
  if (validItems.length === 0) {
    return {
      months: [],
      totalSimulated: 0,
      minSaldoMonth: null,
      negativeMonths: [],
      cardPeaks: {},
      limitWarnings: []
    };
  }

  const cards = dbState?.cards || [];
  const cardById = {};
  cards.forEach((c) => { cardById[c.id] = c; });

  // Descobre o último mês com lançamentos para servir de base estimada caso a simulação avance além de Dez/2027
  let fallbackMonthId = null;
  if (dbState && Array.isArray(dbState.transactions) && dbState.transactions.length > 0) {
    const populatedMonths = Array.from(new Set(dbState.transactions.map((t) => t.mes).filter(Boolean))).sort();
    fallbackMonthId = populatedMonths[populatedMonths.length - 1] || null;
  }
  const fallbackTotals = fallbackMonthId ? getMonthFinancialTotals(fallbackMonthId) : null;

  // Mapeia parcelas simuladas por mês
  const monthBuckets = {};
  let totalSimulated = 0;

  validItems.forEach((item) => {
    const isCredito = item.modo === 'credito';
    const qty = Math.max(1, parseInt(item.parcelas, 10) || 1);
    const total = Math.round(item.valorTotal * 100) / 100;
    const baseParcel = Math.round((total / qty) * 100) / 100;
    const startMonth = item.startMonth || currentMonth;
    totalSimulated += total;

    for (let i = 0; i < qty; i++) {
      const mId = getNextMonthString(startMonth, i);
      const isLast = i === qty - 1;
      const parcelVal = isLast
        ? Math.round((total - baseParcel * (qty - 1)) * 100) / 100
        : baseParcel;

      if (!monthBuckets[mId]) {
        monthBuckets[mId] = {
          monthId: mId,
          installments: [],
          simCreditTotal: 0,
          simDebitTotal: 0,
          simByCard: {}
        };
      }

      monthBuckets[mId].installments.push({
        itemId: item.id,
        descricao: item.descricao || (isCredito ? 'Compra no Cartão' : 'Compra no Débito/Pix'),
        modo: item.modo,
        cardId: isCredito ? item.cardId : null,
        cardName: isCredito ? (cardById[item.cardId]?.nome || 'Cartão') : 'Débito / Pix',
        parcelaAtual: i + 1,
        parcelasTotal: qty,
        valor: parcelVal
      });

      if (isCredito) {
        monthBuckets[mId].simCreditTotal = Math.round((monthBuckets[mId].simCreditTotal + parcelVal) * 100) / 100;
        if (item.cardId) {
          monthBuckets[mId].simByCard[item.cardId] = Math.round(((monthBuckets[mId].simByCard[item.cardId] || 0) + parcelVal) * 100) / 100;
        }
      } else {
        monthBuckets[mId].simDebitTotal = Math.round((monthBuckets[mId].simDebitTotal + parcelVal) * 100) / 100;
      }
    }
  });

  const sortedMonthIds = Object.keys(monthBuckets).sort();
  const cfg = getCumulativeConfig();
  const cumulativeActive = !!useCumulative && !!cfg.enabled;

  // Monta mapa de deltas por mês (incluindo estimativa para meses sem lançamentos)
  const extraDeltaByMonth = {};
  const lastSimMonth = sortedMonthIds[sortedMonthIds.length - 1];
  if (cumulativeActive && cfg.startMonth && lastSimMonth >= cfg.startMonth) {
    let cursor = cfg.startMonth;
    let safety = 0;
    while (cursor <= lastSimMonth && safety < 120) {
      safety++;
      const t = getMonthFinancialTotals(cursor);
      const hasReal = t.monthTxs.length > 0;
      const b = monthBuckets[cursor];
      const delta = {
        simCredit: b ? b.simCreditTotal : 0,
        simDebit: b ? b.simDebitTotal : 0
      };
      if (!hasReal && estimateEmptyMonths && fallbackTotals) {
        delta.receitaOverride = fallbackTotals.receitaLiquidaReal;
        delta.contasFixasOverride = fallbackTotals.contasFixasVariaveis;
        delta.cartoesOverride = 0;
      }
      extraDeltaByMonth[cursor] = delta;
      cursor = getNextMonthString(cursor, 1);
    }
  }

  const months = [];
  const cardPeaks = {};
  const limitWarnings = [];
  const negativeMonths = [];
  let minSaldoMonth = null;

  sortedMonthIds.forEach((mId) => {
    const bucket = monthBuckets[mId];
    const mObj = getMonthById(mId);
    const actualTotals = getMonthFinancialTotals(mId);
    const hasRealData = actualTotals.monthTxs.length > 0;
    const isEstimated = !hasRealData && estimateEmptyMonths && !!fallbackTotals;

    const receitaBase = isEstimated ? fallbackTotals.receitaLiquidaReal : actualTotals.receitaLiquidaReal;
    const contasFixasBase = isEstimated ? fallbackTotals.contasFixasVariaveis : actualTotals.contasFixasVariaveis;
    const cartoesAtivosBase = hasRealData ? actualTotals.cartoesAtivosMes : 0;
    const saldoLivreAtual = Math.round((receitaBase - contasFixasBase - cartoesAtivosBase) * 100) / 100;

    // Calcula fatura atual -> final de cada cartão afetado nesse mês
    const cardsBreakdown = {};
    Object.keys(bucket.simByCard).forEach((cId) => {
      const card = cardById[cId];
      const baseNet = getCardNetSummary(cId, mId).net;
      const added = bucket.simByCard[cId];
      const finalVal = Math.round((baseNet + added) * 100) / 100;
      const limite = card ? (parseFloat(card.limite) || 0) : 0;
      const exceedsLimit = limite > 0 && finalVal > limite;

      cardsBreakdown[cId] = {
        cardId: cId,
        cardName: card ? card.nome : 'Cartão',
        cardColor: card ? (card.cor || '#6366f1') : '#6366f1',
        limite,
        base: baseNet,
        added,
        final: finalVal,
        exceedsLimit
      };

      if (!cardPeaks[cId] || finalVal > cardPeaks[cId].final) {
        cardPeaks[cId] = { ...cardsBreakdown[cId], monthId: mId, monthShort: mObj ? mObj.short : mId };
      }
      if (exceedsLimit) {
        limitWarnings.push({
          monthId: mId,
          monthShort: mObj ? mObj.short : mId,
          cardName: card ? card.nome : 'Cartão',
          final: finalVal,
          limite
        });
      }
    });

    const simTotalMonth = Math.round((bucket.simCreditTotal + bucket.simDebitTotal) * 100) / 100;
    const cartoesAtivosFinal = Math.round((cartoesAtivosBase + bucket.simCreditTotal) * 100) / 100;
    const contasFixasFinal = Math.round((contasFixasBase + bucket.simDebitTotal) * 100) / 100;

    let saldoLivreFinal = Math.round((receitaBase - contasFixasFinal - cartoesAtivosFinal) * 100) / 100;
    let saldoAcumuladoAnterior = 0;
    let usadoDaReserva = 0;
    let saldoAcumuladoFinal = 0;

    if (cumulativeActive && cfg.startMonth && mId >= cfg.startMonth) {
      const cumState = getCumulativeFinancialState(mId, extraDeltaByMonth, true);
      saldoAcumuladoAnterior = cumState.saldoAcumuladoAnterior;
      usadoDaReserva = cumState.usadoDaReserva;
      saldoLivreFinal = cumState.saldoMesFinal;
      saldoAcumuladoFinal = cumState.saldoAcumuladoFinal;
    }

    const row = {
      monthId: mId,
      monthLabel: mObj ? mObj.label : mId,
      monthShort: mObj ? mObj.short : mId,
      isEstimated,
      installments: bucket.installments,
      simCreditTotal: bucket.simCreditTotal,
      simDebitTotal: bucket.simDebitTotal,
      simTotalMonth,
      receitaBase,
      contasFixasBase,
      contasFixasFinal,
      cartoesAtivosBase,
      cartoesAtivosFinal,
      cardsBreakdown,
      saldoLivreAtual,
      saldoLivreFinal,
      saldoAcumuladoAnterior,
      usadoDaReserva,
      saldoAcumuladoFinal
    };

    months.push(row);

    if (saldoLivreFinal < 0) {
      negativeMonths.push(row);
    }
    if (!minSaldoMonth || saldoLivreFinal < minSaldoMonth.saldoLivreFinal) {
      minSaldoMonth = row;
    }
  });

  return {
    months,
    totalSimulated: Math.round(totalSimulated * 100) / 100,
    minSaldoMonth,
    negativeMonths,
    cardPeaks,
    limitWarnings
  };
}

/**
 * Monta o item atual preenchido no formulário do simulador (se houver valor > 0)
 */
function getCurrentSimulatorDraftItem() {
  const modo = document.querySelector('input[name="sim-modo"]:checked')?.value || 'credito';
  const desc = document.getElementById('sim-desc')?.value.trim() || '';
  const cardId = document.getElementById('sim-card')?.value || '';
  const totalVal = parseDecimalBR(document.getElementById('sim-total')?.value || '');
  const parcelas = Math.max(1, parseInt(document.getElementById('sim-parcelas')?.value || '1', 10));
  const startMonth = document.getElementById('sim-start-month')?.value || currentMonth;

  if (isNaN(totalVal) || totalVal <= 0) return null;
  if (modo === 'credito' && !cardId) return null;

  return {
    id: 'sim_draft',
    isDraft: true,
    modo,
    descricao: desc || (modo === 'credito' ? 'Compra Simulada (Cartão)' : (parcelas > 1 ? 'Gasto Mensal (Débito/Pix)' : 'Compra Simulada (Débito/Pix)')),
    cardId: modo === 'credito' ? cardId : null,
    valorTotal: totalVal,
    parcelas,
    valorParcela: Math.round((totalVal / parcelas) * 100) / 100,
    startMonth
  };
}

function renderSimulatorTab() {
  if (!dbState) return;

  const cardSelect = document.getElementById('sim-card');
  const monthSelect = document.getElementById('sim-start-month');
  const dateInput = document.getElementById('sim-purchase-date');

  // Popula cartões ativos (e pausados caso queiram simular) preservando seleção
  if (cardSelect) {
    const prevCard = cardSelect.value;
    const activeCards = (dbState.cards || []).filter((c) => c.status === 'ativo');
    let html = '';
    if (activeCards.length > 0) {
      activeCards.forEach((c) => {
        const limTxt = c.limite ? ` — Limite ${formatBRL(c.limite)}` : '';
        html += `<option value="${c.id}">💳 ${escapeHTML(c.nome)} (${escapeHTML(c.titular)})${limTxt}</option>`;
      });
    } else {
      html = `<option value="">Nenhum cartão ativo cadastrado</option>`;
    }
    cardSelect.innerHTML = html;
    if (prevCard && activeCards.some((c) => c.id === prevCard)) {
      cardSelect.value = prevCard;
    } else if (activeCards.length > 0) {
      cardSelect.value = activeCards[0].id;
    }
  }

  // Popula meses disponíveis preservando seleção
  if (monthSelect) {
    const prevMonth = monthSelect.value;
    let mHtml = '';
    MONTHS_LIST.forEach((m) => {
      mHtml += `<option value="${m.id}">${m.label}</option>`;
    });
    monthSelect.innerHTML = mHtml;
    if (prevMonth && MONTHS_LIST.some((m) => m.id === prevMonth)) {
      monthSelect.value = prevMonth;
    } else {
      monthSelect.value = currentMonth;
    }
  }

  if (dateInput && !dateInput.value) {
    dateInput.value = new Date().toISOString().split('T')[0];
  }

  updateSimCardHint();
  onSimModeChange(true);
  renderSimulationScenarioList();
  renderSimulationResults();
}

function updateSimCardHint() {
  const cardId = document.getElementById('sim-card')?.value;
  const hintEl = document.getElementById('sim-card-cycle-hint');
  if (!hintEl) return;

  const card = (dbState?.cards || []).find((c) => c.id === cardId);
  if (card && (card.diaFechamento || card.diaVencimento || card.limite)) {
    const parts = [];
    if (card.diaFechamento) parts.push(`Fecha dia ${card.diaFechamento}`);
    if (card.diaVencimento) parts.push(`Vence dia ${card.diaVencimento}`);
    if (card.limite) parts.push(`Limite: ${formatBRL(card.limite)}`);
    hintEl.textContent = parts.join(' • ');
    hintEl.classList.remove('hidden');
  } else {
    hintEl.classList.add('hidden');
  }
}

window.onSimModeChange = function(skipRender = false) {
  const modo = document.querySelector('input[name="sim-modo"]:checked')?.value || 'credito';
  const cardGroup = document.getElementById('sim-card-group');
  const totalLabel = document.getElementById('sim-total-label');
  const totalHint = document.getElementById('sim-total-hint');
  const parcelasLabel = document.getElementById('sim-parcelas-label');
  const parcelaValLabel = document.getElementById('sim-parcela-val-label');
  const parcelaValHint = document.getElementById('sim-parcela-val-hint');
  const startLabel = document.getElementById('sim-start-month-label');

  if (modo === 'debito') {
    if (cardGroup) cardGroup.classList.add('hidden');
    if (totalLabel) totalLabel.textContent = 'Valor Total no Período (R$)*';
    if (totalHint) totalHint.textContent = 'Calculado automaticamente ou digite o total';
    if (parcelasLabel) parcelasLabel.textContent = 'Quantidade de Meses';
    if (parcelaValLabel) parcelaValLabel.textContent = 'Valor por Mês (R$)';
    if (parcelaValHint) parcelaValHint.textContent = 'Ex: psicólogo, academia ou curso mensal';
    if (startLabel) startLabel.textContent = 'Mês de Início (Débito/Pix)';
  } else {
    if (cardGroup) cardGroup.classList.remove('hidden');
    if (totalLabel) totalLabel.textContent = 'Valor Total da Compra (R$)*';
    if (totalHint) totalHint.textContent = 'Aceita decimais (ex: 1299,90)';
    if (parcelasLabel) parcelasLabel.textContent = 'Quantidade de Parcelas';
    if (parcelaValLabel) parcelaValLabel.textContent = 'Valor de Cada Parcela (R$)';
    if (parcelaValHint) parcelaValHint.textContent = 'Dividido automaticamente (ou digite a parcela)';
    if (startLabel) startLabel.textContent = 'Mês da 1ª Parcela';
  }

  if (!skipRender) {
    renderSimulationResults();
  }
};

window.onSimCardOrDateChange = function() {
  updateSimCardHint();
  const modo = document.querySelector('input[name="sim-modo"]:checked')?.value || 'credito';
  const cardId = document.getElementById('sim-card')?.value;
  const purchaseDate = document.getElementById('sim-purchase-date')?.value;
  const monthSelect = document.getElementById('sim-start-month');
  const card = (dbState?.cards || []).find((c) => c.id === cardId);

  if (modo === 'credito' && card && card.diaFechamento && purchaseDate && purchaseDate.includes('-')) {
    const [pYear, pMonth, pDayStr] = purchaseDate.split('-');
    const pDay = parseInt(pDayStr, 10);
    const baseMonth = `${pYear}-${pMonth}`;
    const suggested = pDay >= card.diaFechamento ? getNextMonthString(baseMonth, 1) : baseMonth;
    if (monthSelect && Array.from(monthSelect.options).some((o) => o.value === suggested)) {
      monthSelect.value = suggested;
    }
  } else if (modo === 'debito' && purchaseDate && purchaseDate.includes('-')) {
    const [pYear, pMonth] = purchaseDate.split('-');
    const baseMonth = `${pYear}-${pMonth}`;
    if (monthSelect && Array.from(monthSelect.options).some((o) => o.value === baseMonth)) {
      monthSelect.value = baseMonth;
    }
  }

  renderSimulationResults();
};

window.onSimTotalInput = function() {
  simLastEditedField = 'total';
  const totalVal = parseDecimalBR(document.getElementById('sim-total')?.value || '');
  const qty = Math.max(1, parseInt(document.getElementById('sim-parcelas')?.value || '1', 10));
  const partInput = document.getElementById('sim-parcela-val');

  if (partInput) {
    if (!isNaN(totalVal) && totalVal > 0) {
      partInput.value = formatInputDecimalBR(totalVal / qty);
    } else {
      partInput.value = '';
    }
  }
  renderSimulationResults();
};

window.onSimInstallmentsChange = function() {
  const totalInput = document.getElementById('sim-total');
  const partInput = document.getElementById('sim-parcela-val');
  const qty = Math.max(1, parseInt(document.getElementById('sim-parcelas')?.value || '1', 10));
  const totalVal = parseDecimalBR(totalInput?.value || '');
  const partVal = parseDecimalBR(partInput?.value || '');

  if (simLastEditedField === 'parcela' && !isNaN(partVal) && partVal > 0) {
    if (totalInput) totalInput.value = formatInputDecimalBR(partVal * qty);
  } else if (!isNaN(totalVal) && totalVal > 0) {
    if (partInput) partInput.value = formatInputDecimalBR(totalVal / qty);
  } else if (!isNaN(partVal) && partVal > 0 && totalInput) {
    totalInput.value = formatInputDecimalBR(partVal * qty);
  }
  renderSimulationResults();
};

window.onSimInstallmentValInput = function() {
  simLastEditedField = 'parcela';
  const partVal = parseDecimalBR(document.getElementById('sim-parcela-val')?.value || '');
  const qty = Math.max(1, parseInt(document.getElementById('sim-parcelas')?.value || '1', 10));
  const totalInput = document.getElementById('sim-total');

  if (totalInput) {
    if (!isNaN(partVal) && partVal > 0) {
      totalInput.value = formatInputDecimalBR(partVal * qty);
    } else {
      totalInput.value = '';
    }
  }
  renderSimulationResults();
};

window.addSimulationItem = function() {
  const draft = getCurrentSimulatorDraftItem();
  if (!draft) {
    showToast('Informe um valor válido antes de empilhar a compra no cenário!', 'warning');
    return;
  }

  simulationScenario.push({
    ...draft,
    id: 'sim_' + Date.now(),
    isDraft: false
  });

  // Limpa campos de texto/valor para digitar a próxima compra hipotética
  const descEl = document.getElementById('sim-desc');
  const totalEl = document.getElementById('sim-total');
  const partEl = document.getElementById('sim-parcela-val');
  if (descEl) descEl.value = '';
  if (totalEl) totalEl.value = '';
  if (partEl) partEl.value = '';

  renderSimulationScenarioList();
  renderSimulationResults();
  showToast(`"${draft.descricao}" adicionada ao cenário de simulação!`, 'info');
};

window.removeSimulationItem = function(itemId) {
  simulationScenario = simulationScenario.filter((it) => it.id !== itemId);
  renderSimulationScenarioList();
  renderSimulationResults();
};

window.clearSimulationScenario = function() {
  simulationScenario = [];
  renderSimulationScenarioList();
  renderSimulationResults();
};

window.clearSimulationAll = function() {
  simulationScenario = [];
  const descEl = document.getElementById('sim-desc');
  const totalEl = document.getElementById('sim-total');
  const partEl = document.getElementById('sim-parcela-val');
  if (descEl) descEl.value = '';
  if (totalEl) totalEl.value = '';
  if (partEl) partEl.value = '';

  renderSimulationScenarioList();
  renderSimulationResults();
  showToast('Simulação limpa!', 'info');
};

function renderSimulationScenarioList() {
  const wrapper = document.getElementById('sim-scenario-wrapper');
  const listEl = document.getElementById('sim-scenario-list');
  const countEl = document.getElementById('sim-scenario-count');
  if (!wrapper || !listEl) return;

  if (simulationScenario.length === 0) {
    wrapper.classList.add('hidden');
    listEl.innerHTML = '';
    return;
  }

  const cardMap = {};
  (dbState?.cards || []).forEach((c) => { cardMap[c.id] = c.nome; });

  wrapper.classList.remove('hidden');
  if (countEl) countEl.textContent = simulationScenario.length;

  listEl.innerHTML = simulationScenario.map((it) => {
    const labelPay = it.modo === 'credito'
      ? `${it.parcelas}x de ${formatBRL(it.valorParcela)} (${escapeHTML(cardMap[it.cardId] || 'Cartão')})`
      : (it.parcelas > 1
        ? `${it.parcelas} meses de ${formatBRL(it.valorParcela)} (Débito/Pix)`
        : `À vista Débito/Pix (${formatBRL(it.valorTotal)})`);
    return `
      <span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-indigo-50 border border-indigo-200 text-xs text-indigo-900 font-semibold">
        <span>${it.modo === 'credito' ? '💳' : '💵'} ${escapeHTML(it.descricao)} — <strong>${labelPay}</strong></span>
        <button type="button" onclick="removeSimulationItem('${it.id}')" class="text-indigo-400 hover:text-rose-600 transition" title="Remover do cenário">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </span>
    `;
  }).join('');
}

window.renderSimulationResults = function() {
  const emptyEl = document.getElementById('sim-empty-state');
  const resultsEl = document.getElementById('sim-results-wrapper');
  const commitBtn = document.getElementById('btn-sim-commit');
  if (!emptyEl || !resultsEl) return;

  const draft = getCurrentSimulatorDraftItem();
  const allItems = [...simulationScenario, ...(draft ? [draft] : [])];

  if (allItems.length === 0) {
    emptyEl.classList.remove('hidden');
    resultsEl.classList.add('hidden');
    if (commitBtn) commitBtn.classList.add('hidden');
    return;
  }

  emptyEl.classList.add('hidden');
  resultsEl.classList.remove('hidden');
  if (commitBtn) commitBtn.classList.remove('hidden');

  const estimateEmpty = document.getElementById('sim-estimate-empty-months')?.checked !== false;
  const useCumulative = document.getElementById('sim-use-cumulative')?.checked !== false;
  const proj = computeSimulationProjection(allItems, estimateEmpty, useCumulative);

  // Banner de Veredito
  const verdictEl = document.getElementById('sim-verdict-banner');
  if (verdictEl) {
    const hasNegative = proj.negativeMonths.length > 0;
    const limitAlertHtml = proj.limitWarnings.length > 0
      ? `<div class="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-200 text-xs font-bold">
          <i class="fa-solid fa-credit-card"></i>
          <span>Atenção: fatura ultrapassa o limite em ${proj.limitWarnings.length} mês(es) (${proj.limitWarnings.slice(0, 3).map((w) => `${w.cardName} ${w.monthShort}: ${formatBRL(w.final)}`).join(', ')})</span>
        </div>`
      : '';

    if (!hasNegative) {
      verdictEl.innerHTML = `
        <div class="bg-gradient-to-r from-emerald-900 via-slate-900 to-teal-950 rounded-2xl p-4 sm:p-5 text-white border border-emerald-500/40 shadow-md">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div class="space-y-1">
              <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                <i class="fa-solid fa-circle-check"></i> COMPRA VIÁVEL ✅
              </span>
              <h3 class="text-base sm:text-lg font-bold font-display text-white">
                O Saldo Livre continua POSITIVO em todos os ${proj.months.length} mês(es) simulados!
              </h3>
              <p class="text-xs sm:text-sm text-slate-300">
                Menor Saldo Livre projetado: <strong class="text-emerald-300">${formatBRL(proj.minSaldoMonth.saldoLivreFinal)}</strong> em <strong>${proj.minSaldoMonth.monthLabel}</strong>.
              </p>
              ${limitAlertHtml}
            </div>
          </div>
        </div>
      `;
    } else {
      const negList = proj.negativeMonths.map((m) => `${m.monthShort} (${formatBRL(m.saldoLivreFinal)})`).join(', ');
      verdictEl.innerHTML = `
        <div class="bg-gradient-to-r from-rose-950 via-slate-900 to-amber-950 rounded-2xl p-4 sm:p-5 text-white border border-rose-500/40 shadow-md">
          <div class="space-y-1.5">
            <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-rose-500/20 text-rose-300 border border-rose-400/40 animate-pulse">
              <i class="fa-solid fa-triangle-exclamation"></i> ALERTA: FICA NO VERMELHO ⚠️
            </span>
            <h3 class="text-base sm:text-lg font-bold font-display text-white">
              ${proj.negativeMonths.length} de ${proj.months.length} mês(es) ficariam com Saldo Livre NEGATIVO
            </h3>
            <p class="text-xs sm:text-sm text-rose-200">
              Meses no vermelho: <strong>${negList}</strong>. Pior saldo: <strong class="text-rose-300">${formatBRL(proj.minSaldoMonth.saldoLivreFinal)}</strong> em <strong>${proj.minSaldoMonth.monthLabel}</strong>.
            </p>
            ${limitAlertHtml}
          </div>
        </div>
      `;
    }
  }

  // 4 KPIs
  const totalEl = document.getElementById('sim-kpi-total');
  const totalSubEl = document.getElementById('sim-kpi-total-sub');
  const cardLabelEl = document.getElementById('sim-kpi-card-label');
  const cardPeakEl = document.getElementById('sim-kpi-card-peak');
  const cardSubEl = document.getElementById('sim-kpi-card-sub');
  const minSaldoEl = document.getElementById('sim-kpi-min-saldo');
  const minSaldoSubEl = document.getElementById('sim-kpi-min-saldo-sub');
  const periodEl = document.getElementById('sim-kpi-period');
  const periodSubEl = document.getElementById('sim-kpi-period-sub');
  const tableBadgeEl = document.getElementById('sim-table-badge');
  const colHeaderEl = document.getElementById('sim-col-target-header');

  if (totalEl) totalEl.textContent = formatBRL(proj.totalSimulated);
  if (totalSubEl) {
    if (allItems.length === 1) {
      const only = allItems[0];
      totalSubEl.textContent = only.modo === 'credito'
        ? `${only.parcelas}x de ${formatBRL(only.valorParcela)}`
        : (only.parcelas > 1
          ? `${only.parcelas} meses de ${formatBRL(only.valorParcela)} no Débito/Pix`
          : 'Pagamento à vista no Débito / Pix');
    } else {
      totalSubEl.textContent = `${allItems.length} compras combinadas no cenário`;
    }
  }

  const peakValues = Object.values(proj.cardPeaks);
  const hasCreditItems = peakValues.length > 0;
  if (hasCreditItems) {
    peakValues.sort((a, b) => b.final - a.final);
    const topPeak = peakValues[0];
    if (cardLabelEl) cardLabelEl.textContent = `Maior Fatura (${topPeak.cardName})`;
    if (cardPeakEl) cardPeakEl.textContent = formatBRL(topPeak.final);
    if (cardSubEl) cardSubEl.textContent = `Em ${topPeak.monthShort} (antes: ${formatBRL(topPeak.base)})`;
    if (colHeaderEl) colHeaderEl.textContent = peakValues.length === 1 ? `${topPeak.cardName} (Atual → Final)` : 'Cartão(ões) (Atual → Final)';
  } else {
    const peakDebitMonth = proj.months.reduce((best, cur) => (cur.contasFixasFinal > best.contasFixasFinal ? cur : best), proj.months[0]);
    if (cardLabelEl) cardLabelEl.textContent = 'Maior Débito/Contas (Final)';
    if (cardPeakEl) cardPeakEl.textContent = formatBRL(peakDebitMonth.contasFixasFinal);
    if (cardSubEl) cardSubEl.textContent = `Em ${peakDebitMonth.monthShort} (antes: ${formatBRL(peakDebitMonth.contasFixasBase)})`;
    if (colHeaderEl) colHeaderEl.textContent = 'Débito / Contas (Atual → Final)';
  }

  if (minSaldoEl && proj.minSaldoMonth) {
    minSaldoEl.textContent = formatBRL(proj.minSaldoMonth.saldoLivreFinal);
    minSaldoEl.className = proj.minSaldoMonth.saldoLivreFinal >= 0
      ? 'text-lg sm:text-xl font-bold font-display text-emerald-600 mt-1'
      : 'text-lg sm:text-xl font-bold font-display text-rose-600 mt-1';
  }
  if (minSaldoSubEl && proj.minSaldoMonth) {
    minSaldoSubEl.textContent = `Em ${proj.minSaldoMonth.monthShort} (antes: ${formatBRL(proj.minSaldoMonth.saldoLivreAtual)})`;
  }

  const firstM = proj.months[0];
  const lastM = proj.months[proj.months.length - 1];
  if (periodEl) periodEl.textContent = `${proj.months.length} ${proj.months.length === 1 ? 'mês' : 'meses'}`;
  if (periodSubEl) periodSubEl.textContent = firstM.monthId === lastM.monthId ? firstM.monthLabel : `${firstM.monthShort} até ${lastM.monthShort}`;
  if (tableBadgeEl) tableBadgeEl.textContent = `${proj.months.length} ${proj.months.length === 1 ? 'mês projetado' : 'meses projetados'}`;

  // Tabela Desktop & Cards Mobile
  const tbody = document.getElementById('sim-months-table-body');
  const mobileList = document.getElementById('sim-months-mobile-list');

  let tableHtml = '';
  let mobileHtml = '';

  proj.months.forEach((m) => {
    const isPositive = m.saldoLivreFinal >= 0;
    const saldoFinalColor = isPositive ? 'text-emerald-700 bg-emerald-50 border-emerald-200' : 'text-rose-700 bg-rose-50 border-rose-200';
    const estBadge = m.isEstimated
      ? `<span class="ml-1 px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200 text-[9px] font-bold" title="Mês ainda sem lançamentos; receita e contas fixas estimadas pelo último mês preenchido">Est.</span>`
      : '';

    const parcelsHtml = m.installments.map((inst) => {
      const badge = inst.modo === 'credito'
        ? `<span class="px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200 font-bold text-[10px]">${inst.parcelaAtual}/${inst.parcelasTotal}</span>`
        : `<span class="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold text-[10px]">${inst.parcelasTotal > 1 ? `Débito ${inst.parcelaAtual}/${inst.parcelasTotal}` : 'Débito'}</span>`;
      return `<div class="flex items-center gap-1.5 text-xs">${badge} <span class="font-semibold text-slate-700 truncate max-w-[160px]">${escapeHTML(inst.descricao)}</span> <span class="font-mono font-bold text-indigo-700">+${formatBRL(inst.valor)}</span></div>`;
    }).join('');

    // Coluna do Cartão (ou Débito) Atual -> Final
    let targetColHtml = '';
    let targetMobileHtml = '';
    const cardEntries = Object.values(m.cardsBreakdown);
    if (cardEntries.length > 0) {
      targetColHtml = cardEntries.map((ce) => {
        const limWarn = ce.exceedsLimit ? `<span class="text-[10px] text-amber-600 font-bold block">⚠️ Acima do limite (${formatBRL(ce.limite)})</span>` : '';
        const namePrefix = cardEntries.length > 1 ? `<span class="text-[10px] text-slate-500 font-semibold">${escapeHTML(ce.cardName)}: </span>` : '';
        return `
          <div class="text-right">
            ${namePrefix}<span class="text-slate-400 font-mono text-[11px]">${formatBRL(ce.base)}</span>
            <i class="fa-solid fa-arrow-right text-[9px] text-slate-400 mx-1"></i>
            <span class="font-mono font-bold text-indigo-700">${formatBRL(ce.final)}</span>
            ${limWarn}
          </div>
        `;
      }).join('');
      targetMobileHtml = cardEntries.map((ce) => `
        <div class="flex items-center justify-between text-xs">
          <span class="text-slate-500">💳 ${escapeHTML(ce.cardName)}</span>
          <span>
            <span class="text-slate-400 font-mono">${formatBRL(ce.base)}</span>
            <i class="fa-solid fa-arrow-right text-[9px] text-slate-400 mx-1"></i>
            <strong class="font-mono text-indigo-700">${formatBRL(ce.final)}</strong>
          </span>
        </div>
      `).join('');
    } else {
      targetColHtml = `
        <div class="text-right">
          <span class="text-slate-400 font-mono text-[11px]">${formatBRL(m.contasFixasBase)}</span>
          <i class="fa-solid fa-arrow-right text-[9px] text-slate-400 mx-1"></i>
          <span class="font-mono font-bold text-rose-600">${formatBRL(m.contasFixasFinal)}</span>
        </div>
      `;
      targetMobileHtml = `
        <div class="flex items-center justify-between text-xs">
          <span class="text-slate-500">💵 Débito / Contas</span>
          <span>
            <span class="text-slate-400 font-mono">${formatBRL(m.contasFixasBase)}</span>
            <i class="fa-solid fa-arrow-right text-[9px] text-slate-400 mx-1"></i>
            <strong class="font-mono text-rose-600">${formatBRL(m.contasFixasFinal)}</strong>
          </span>
        </div>
      `;
    }

    const reserveUsedBadge = m.usadoDaReserva > 0
      ? `<span class="block text-[10px] font-bold text-indigo-600 mt-0.5">+${formatBRL(m.usadoDaReserva)} da reserva</span>`
      : '';

    tableHtml += `
      <tr class="hover:bg-slate-50/80 transition ${!isPositive ? 'bg-rose-50/30' : ''}">
        <td class="py-3 px-4 font-bold text-slate-800 whitespace-nowrap">
          ${m.monthLabel} ${estBadge}
        </td>
        <td class="py-3 px-4 space-y-1">
          ${parcelsHtml}
        </td>
        <td class="py-3 px-4 whitespace-nowrap">
          ${targetColHtml}
        </td>
        <td class="py-3 px-4 text-right font-mono whitespace-nowrap">
          <span class="text-slate-400 text-[11px]">${formatBRL(m.cartoesAtivosBase)}</span>
          <i class="fa-solid fa-arrow-right text-[9px] text-slate-400 mx-1"></i>
          <span class="font-bold text-slate-800">${formatBRL(m.cartoesAtivosFinal)}</span>
        </td>
        <td class="py-3 px-4 text-right whitespace-nowrap">
          <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl border font-mono font-extrabold text-xs ${saldoFinalColor}">
            <i class="fa-solid ${isPositive ? 'fa-circle-check' : 'fa-triangle-exclamation'} text-[10px]"></i>
            <span>${formatBRL(m.saldoLivreFinal)}</span>
          </span>
          ${reserveUsedBadge}
        </td>
        <td class="py-3 px-4 text-right font-mono whitespace-nowrap">
          <span class="font-bold text-emerald-700">${formatBRL(m.saldoAcumuladoFinal)}</span>
        </td>
      </tr>
    `;

    mobileHtml += `
      <div class="p-3.5 rounded-2xl border ${isPositive ? 'border-slate-200 bg-white' : 'border-rose-200 bg-rose-50/40'} space-y-2.5">
        <div class="flex items-center justify-between gap-2">
          <span class="font-bold text-sm text-slate-900">${m.monthLabel} ${estBadge}</span>
          <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border font-mono font-extrabold text-xs ${saldoFinalColor}">
            ${isPositive ? '✅' : '⚠️'} ${formatBRL(m.saldoLivreFinal)}
          </span>
        </div>
        <div class="space-y-1">${parcelsHtml}</div>
        <div class="pt-2 border-t border-slate-100 space-y-1">
          ${targetMobileHtml}
          <div class="flex items-center justify-between text-xs">
            <span class="text-slate-500">Total Cartões Ativos</span>
            <span class="font-mono font-semibold text-slate-700">${formatBRL(m.cartoesAtivosFinal)}</span>
          </div>
          ${m.usadoDaReserva > 0 ? `
            <div class="flex items-center justify-between text-xs">
              <span class="text-indigo-600 font-semibold">🛡️ Usado da Reserva</span>
              <span class="font-mono font-bold text-indigo-700">+${formatBRL(m.usadoDaReserva)}</span>
            </div>
          ` : ''}
          <div class="flex items-center justify-between text-xs">
            <span class="text-slate-500">Saldo Acumulado Final</span>
            <strong class="font-mono text-emerald-700">${formatBRL(m.saldoAcumuladoFinal)}</strong>
          </div>
        </div>
      </div>
    `;
  });

  if (tbody) tbody.innerHTML = tableHtml;
  if (mobileList) mobileList.innerHTML = mobileHtml;
};

/**
 * Converte a simulação atual em lançamentos reais no orçamento do casal
 */
window.commitSimulationToBudget = function() {
  const draft = getCurrentSimulatorDraftItem();
  const allItems = [...simulationScenario, ...(draft ? [draft] : [])];
  if (allItems.length === 0) return;

  const totalSum = allItems.reduce((acc, it) => acc + it.valorTotal, 0);
  if (!confirm(`Deseja efetivar ${allItems.length} compra(s) simulada(s) no total de ${formatBRL(totalSum)} no seu orçamento real?`)) {
    return;
  }

  const purchaseDate = document.getElementById('sim-purchase-date')?.value || new Date().toISOString().split('T')[0];

  allItems.forEach((item, idxItem) => {
    const isCredito = item.modo === 'credito';
    const qty = Math.max(1, parseInt(item.parcelas, 10) || 1);
    const total = Math.round(item.valorTotal * 100) / 100;
    const baseParcel = Math.round((total / qty) * 100) / 100;
    const card = isCredito ? (dbState.cards || []).find((c) => c.id === item.cardId) : null;
    const dueDay = card && card.diaVencimento ? card.diaVencimento : (parseInt(purchaseDate.split('-')[2], 10) || 10);
    const groupId = qty > 1 ? `sim_commit_${Date.now()}_${idxItem}` : null;

    for (let i = 0; i < qty; i++) {
      const targetMonth = getNextMonthString(item.startMonth, i);
      const parcelVal = i === qty - 1
        ? Math.round((total - baseParcel * (qty - 1)) * 100) / 100
        : baseParcel;
      const dueDate = buildDateForMonth(targetMonth, dueDay);

      dbState.transactions.push({
        id: `tx_sim_${Date.now()}_${idxItem}_${i + 1}`,
        tipo: 'despesa',
        status: 'pendente',
        valor: parcelVal,
        mes: targetMonth,
        data: isCredito ? purchaseDate : dueDate,
        dataVencimento: dueDate,
        descricao: qty > 1 ? `${item.descricao} (${i + 1}/${qty})` : item.descricao,
        categoria: isCredito
          ? 'Cartão de Crédito'
          : (/psicolog|terap|saude|saúde|medic|dentist|exame|clinica|clínica/i.test(item.descricao || '') ? 'Saúde' : 'Compras Pessoais'),
        responsavel: 'Casa',
        formaPagamento: isCredito ? item.cardId : 'pix',
        lancadoPor: currentUser,
        parcelasTotal: qty,
        parcelaAtual: i + 1,
        ...(groupId ? { parcelaId: groupId } : {})
      });
    }
  });

  saveDatabase(currentUser);
  clearSimulationAll();
  showToast('Compra(s) efetivada(s) no orçamento com sucesso! 🎉', 'success');
};


// ============================================================
// 10. MODAL: NOVO / EDITAR LANÇAMENTO & PARCELAMENTO AUTOMÁTICO
// ============================================================

function populateTerceiroCardOptions(selectedCardId = null, selectedCompraId = null) {
  const cardSelect = document.getElementById('tx-terceiro-cartao');
  const compraSelect = document.getElementById('tx-terceiro-compra');
  const targetMonth = document.getElementById('tx-mes')?.value || currentMonth;

  const cards = dbState?.cards || [];
  const activeCards = cards.filter((c) => c.status === 'ativo');
  const pausedCards = cards.filter((c) => c.status === 'pausado');
  const cardMap = {};
  cards.forEach((c) => { cardMap[c.id] = c.nome; });

  if (cardSelect) {
    let cardHtml = '';
    if (activeCards.length > 0) {
      cardHtml += `<optgroup label="Cartões Ativos">`;
      activeCards.forEach((c) => {
        cardHtml += `<option value="${c.id}">💳 ${escapeHTML(c.nome)} (${escapeHTML(c.titular)})</option>`;
      });
      cardHtml += `</optgroup>`;
    }
    if (pausedCards.length > 0) {
      cardHtml += `<optgroup label="Cartões no Cofre (Pausados)">`;
      pausedCards.forEach((c) => {
        cardHtml += `<option value="${c.id}">🔒 ${escapeHTML(c.nome)} (${escapeHTML(c.titular)})</option>`;
      });
      cardHtml += `</optgroup>`;
    }
    cardSelect.innerHTML = cardHtml;
    if (selectedCardId && cardMap[selectedCardId]) {
      cardSelect.value = selectedCardId;
    } else if (activeCards.length > 0) {
      cardSelect.value = activeCards[0].id;
    }
  }

  if (compraSelect) {
    const cardIds = new Set(cards.map((c) => c.id));
    const monthCardExpenses = (dbState?.transactions || []).filter(
      (tx) => tx.mes === targetMonth && tx.tipo === 'despesa' && cardIds.has(tx.formaPagamento)
    );
    const thirdPartyCardExpenses = monthCardExpenses.filter(
      (tx) => tx.responsavel === 'Terceiros' || (tx.categoria && tx.categoria.includes('Terceiros'))
    );
    const otherCardExpenses = monthCardExpenses.filter(
      (tx) => !(tx.responsavel === 'Terceiros' || (tx.categoria && tx.categoria.includes('Terceiros')))
    );

    let compHtml = `<option value="">Abater diretamente da fatura geral do cartão</option>`;
    if (thirdPartyCardExpenses.length > 0) {
      compHtml += `<optgroup label="🤝 Compras de Terceiros no Cartão (${targetMonth})">`;
      thirdPartyCardExpenses.forEach((tx) => {
        compHtml += `<option value="${tx.id}" data-card="${tx.formaPagamento}" data-valor="${tx.valor}" data-desc="${escapeHTML(tx.descricao)}">${escapeHTML(tx.descricao)} — ${formatBRL(tx.valor)} (${escapeHTML(cardMap[tx.formaPagamento] || 'Cartão')})</option>`;
      });
      compHtml += `</optgroup>`;
    }
    if (otherCardExpenses.length > 0) {
      compHtml += `<optgroup label="💳 Outras Compras no Cartão (${targetMonth})">`;
      otherCardExpenses.forEach((tx) => {
        compHtml += `<option value="${tx.id}" data-card="${tx.formaPagamento}" data-valor="${tx.valor}" data-desc="${escapeHTML(tx.descricao)}">${escapeHTML(tx.descricao)} — ${formatBRL(tx.valor)} (${escapeHTML(cardMap[tx.formaPagamento] || 'Cartão')})</option>`;
      });
      compHtml += `</optgroup>`;
    }
    compraSelect.innerHTML = compHtml;
    if (selectedCompraId) {
      compraSelect.value = selectedCompraId;
    }
  }
}

window.onTxTerceiroModoChange = function() {
  const modo = document.querySelector('input[name="tx-terceiro-modo"]:checked')?.value || 'somar_receita';
  const cardGroup = document.getElementById('tx-terceiro-card-group');
  const hintEl = document.getElementById('tx-terceiro-modo-hint');

  if (modo === 'abater_cartao') {
    if (cardGroup) cardGroup.classList.remove('hidden');
    if (hintEl) {
      hintEl.innerHTML = 'O valor será <strong>abatido da fatura do cartão escolhido</strong> (ex: reembolso de compra feita para terceiro), sem inflar a Receita Líquida.';
    }
    populateTerceiroCardOptions(
      document.getElementById('tx-terceiro-cartao')?.value,
      document.getElementById('tx-terceiro-compra')?.value
    );
  } else if (modo === 'somar_receita') {
    if (cardGroup) cardGroup.classList.add('hidden');
    if (hintEl) {
      hintEl.innerHTML = 'O valor será <strong>somado diretamente na Receita Líquida Real</strong> e aumentará o Saldo Livre do mês.';
    }
  } else {
    if (cardGroup) cardGroup.classList.add('hidden');
    if (hintEl) {
      hintEl.innerHTML = 'Mantido apenas para <strong>controle isolado</strong> na aba Terceiros, sem alterar Receita Líquida ou Cartões.';
    }
  }
};

window.onTxTerceiroCompraChange = function() {
  const compraSelect = document.getElementById('tx-terceiro-compra');
  const cardSelect = document.getElementById('tx-terceiro-cartao');
  const valorInput = document.getElementById('tx-valor');
  const descInput = document.getElementById('tx-descricao');
  if (!compraSelect) return;

  const opt = compraSelect.options[compraSelect.selectedIndex];
  if (opt && opt.value) {
    const cId = opt.getAttribute('data-card');
    const cVal = opt.getAttribute('data-valor');
    const cDesc = opt.getAttribute('data-desc');
    if (cId && cardSelect) cardSelect.value = cId;
    if (cVal && valorInput && !valorInput.value.trim()) {
      valorInput.value = formatInputDecimalBR(cVal);
      updateInstallmentPreview();
    }
    if (cDesc && descInput && !descInput.value.trim()) {
      descInput.value = `Abatimento: ${cDesc}`;
    }
  }
};

/**
 * Retorna o objeto do cartão selecionado na Forma de Pagamento do modal Novo Lançamento (ou null se Pix/Dinheiro)
 */
function getTxSelectedCard() {
  const payVal = document.getElementById('tx-formapagamento')?.value;
  if (!payVal) return null;
  return (dbState?.cards || []).find((c) => c.id === payVal) || null;
}

/**
 * Garante que um <select> de mês contenha a opção desejada (ex: quando a fatura do cartão avança para o mês seguinte)
 */
function ensureSelectHasMonthOption(selectEl, monthId) {
  if (!selectEl || !monthId) return;
  const exists = Array.from(selectEl.options).some((o) => o.value === monthId);
  if (!exists) {
    const mObj = buildMonthObject(monthId);
    if (mObj) {
      const opt = document.createElement('option');
      opt.value = mObj.id;
      opt.textContent = mObj.label;
      selectEl.appendChild(opt);
    }
  }
}

/**
 * Calcula o mês de referência da fatura e a data de vencimento de acordo com o ciclo do cartão
 */
function getCardCycleBillingInfo(card, fallbackMonth = currentMonth) {
  const now = new Date();
  const todayMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const todayDay = now.getDate();
  const opMonth = getOperationalMonth();
  const nextTodayMonth = computeOffsetMonthId(todayMonth, 1);

  const todayInCalendar = MONTHS_LIST.some((m) => m.id === todayMonth || m.id === nextTodayMonth);
  let refMonth = fallbackMonth || currentMonth;
  let afterClosing = false;

  if (todayInCalendar && (!fallbackMonth || fallbackMonth === todayMonth || fallbackMonth === opMonth)) {
    let offset = 0;
    if (card && card.diaFechamento) {
      if (todayDay >= card.diaFechamento) {
        offset += 1;
        afterClosing = true;
      }
      if (card.diaVencimento && card.diaFechamento > card.diaVencimento) {
        offset += 1;
      }
    }
    refMonth = computeOffsetMonthId(todayMonth, offset);
  }

  const dueDay = (card && card.diaVencimento) ? card.diaVencimento : 10;
  const dueDate = buildDateForMonth(refMonth, dueDay);

  return {
    refMonth,
    dueDay,
    dueDate,
    afterClosing,
    hasDueDay: !!(card && card.diaVencimento),
    hasClosingDay: !!(card && card.diaFechamento)
  };
}

/**
 * Atualiza a dica visual do ciclo do cartão e sincroniza Data de Vencimento e Mês de Referência
 */
function syncTxCardFieldsUI(card, options = {}) {
  const { preserveMonth = false, preserveDate = false } = options;
  const mesSelect = document.getElementById('tx-mes');
  const dataInput = document.getElementById('tx-data');
  const payHint = document.getElementById('tx-payment-hint');
  const dataBadge = document.getElementById('tx-data-card-badge');
  const mesBadge = document.getElementById('tx-mes-card-badge');
  const instGroup = document.getElementById('tx-installment-group');
  const instIcon = document.getElementById('tx-installment-icon');
  const instCardBadge = document.getElementById('tx-installment-card-badge');

  const today = new Date();
  const todayMonth = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
  const defaultNonCardDueDate = currentMonth === todayMonth
    ? today.toISOString().split('T')[0]
    : buildDateForMonth(currentMonth, 10);

  if (card) {
    const cycle = getCardCycleBillingInfo(card, currentMonth);

    if (mesSelect && !preserveMonth) {
      ensureSelectHasMonthOption(mesSelect, cycle.refMonth);
      mesSelect.value = cycle.refMonth;
    }

    const effectiveMonth = (mesSelect && mesSelect.value) ? mesSelect.value : cycle.refMonth;
    const effectiveDueDate = buildDateForMonth(effectiveMonth, cycle.dueDay);

    if (dataInput && !preserveDate) {
      dataInput.value = effectiveDueDate;
    }

    // Bloqueia edição manual da data de vencimento quando o cartão tem dia de vencimento configurado
    if (dataInput) {
      if (cycle.hasDueDay) {
        dataInput.readOnly = true;
        dataInput.tabIndex = -1;
        dataInput.classList.add('bg-indigo-50/70', 'border-indigo-200', 'text-indigo-900', 'pointer-events-none', 'select-none');
        dataInput.classList.remove('bg-slate-50', 'border-slate-200', 'text-slate-800');
      } else {
        dataInput.readOnly = false;
        dataInput.tabIndex = 0;
        dataInput.classList.remove('bg-indigo-50/70', 'border-indigo-200', 'text-indigo-900', 'pointer-events-none', 'select-none');
        dataInput.classList.add('bg-slate-50', 'border-slate-200', 'text-slate-800');
      }
    }

    if (mesSelect) {
      mesSelect.classList.add('bg-indigo-50/60', 'border-indigo-200', 'text-indigo-900', 'font-semibold');
      mesSelect.classList.remove('bg-slate-50', 'border-slate-200');
    }

    if (dataBadge) {
      dataBadge.textContent = cycle.hasDueDay ? `Dia ${card.diaVencimento}` : 'Cartão';
      dataBadge.classList.remove('hidden');
    }
    if (mesBadge) {
      mesBadge.textContent = 'Fatura';
      mesBadge.classList.remove('hidden');
    }

    const isRecChecked = !!document.getElementById('tx-recorrente')?.checked;
    const recCardBadge = document.getElementById('tx-recorrente-card-badge');

    if (instGroup) {
      if (isRecChecked) {
        instGroup.classList.add('bg-teal-50/70', 'border-teal-200');
        instGroup.classList.remove('bg-slate-50', 'border-slate-200', 'bg-indigo-50/60', 'border-indigo-200');
      } else {
        instGroup.classList.add('bg-indigo-50/60', 'border-indigo-200');
        instGroup.classList.remove('bg-slate-50', 'border-slate-200', 'bg-teal-50/70', 'border-teal-200');
      }
    }
    if (instIcon) {
      instIcon.className = 'fa-solid fa-credit-card text-indigo-600';
    }
    if (instCardBadge) {
      instCardBadge.textContent = `Fatura ${card.nome}`;
      instCardBadge.classList.remove('hidden');
    }
    if (recCardBadge) {
      recCardBadge.textContent = `Fatura ${card.nome}`;
      recCardBadge.classList.remove('hidden');
    }

    if (payHint) {
      const mObj = buildMonthObject(effectiveMonth);
      const mShort = mObj ? mObj.short : effectiveMonth;
      const shownDueDate = dataInput?.value || effectiveDueDate;
      const parts = [];
      if (card.diaFechamento) parts.push(`Fecha dia ${card.diaFechamento}`);
      if (card.diaVencimento) parts.push(`Vence dia ${card.diaVencimento}`);
      const cycleText = parts.length > 0 ? parts.join(' • ') : 'Sem ciclo configurado';
      const closingNote = (!preserveMonth && cycle.afterClosing) ? ' (após fechamento)' : '';

      payHint.className = 'text-[11px] text-indigo-700 bg-indigo-50/80 border border-indigo-200/80 rounded-xl px-2.5 py-1.5 mt-1.5 font-medium';
      payHint.innerHTML = `<i class="fa-solid fa-credit-card mr-1"></i><strong>${escapeHTML(card.nome)}</strong> • ${cycleText} → Fatura <strong>${mShort}</strong>${closingNote} (venc. <strong>${formatDateBr(shownDueDate)}</strong>).`;
    }
  } else {
    // Pix ou Dinheiro / Débito: libera data de vencimento e restaura visual padrão
    if (mesSelect && !preserveMonth) {
      ensureSelectHasMonthOption(mesSelect, currentMonth);
      mesSelect.value = currentMonth;
    }
    if (dataInput) {
      dataInput.readOnly = false;
      dataInput.tabIndex = 0;
      dataInput.classList.remove('bg-indigo-50/70', 'border-indigo-200', 'text-indigo-900', 'pointer-events-none', 'select-none');
      dataInput.classList.add('bg-slate-50', 'border-slate-200', 'text-slate-800');
      if (!preserveDate) {
        dataInput.value = defaultNonCardDueDate;
      }
    }
    if (mesSelect) {
      mesSelect.classList.remove('bg-indigo-50/60', 'border-indigo-200', 'text-indigo-900', 'font-semibold');
      mesSelect.classList.add('bg-slate-50', 'border-slate-200');
    }
    if (dataBadge) dataBadge.classList.add('hidden');
    if (mesBadge) mesBadge.classList.add('hidden');

    const isRecChecked = !!document.getElementById('tx-recorrente')?.checked;
    const recCardBadge = document.getElementById('tx-recorrente-card-badge');

    if (instGroup) {
      if (isRecChecked) {
        instGroup.classList.add('bg-teal-50/70', 'border-teal-200');
        instGroup.classList.remove('bg-indigo-50/60', 'border-indigo-200', 'bg-slate-50', 'border-slate-200');
      } else {
        instGroup.classList.remove('bg-indigo-50/60', 'border-indigo-200', 'bg-teal-50/70', 'border-teal-200');
        instGroup.classList.add('bg-slate-50', 'border-slate-200');
      }
    }
    if (instIcon) {
      instIcon.className = 'fa-solid fa-calendar-days text-emerald-600';
    }
    if (instCardBadge) instCardBadge.classList.add('hidden');
    if (recCardBadge) recCardBadge.classList.add('hidden');

    if (payHint) {
      payHint.className = 'text-[11px] text-slate-400 mt-1';
      payHint.innerHTML = 'Apenas cartões com status <strong>Ativo</strong> aparecem nesta lista.';
    }
  }

  const tipo = document.querySelector('input[name="tx-tipo"]:checked')?.value;
  if (tipo === 'terceiros') {
    populateTerceiroCardOptions(document.getElementById('tx-terceiro-cartao')?.value);
  }
  const activeStartMonth = document.getElementById('tx-mes')?.value || currentMonth;
  syncRecurrenceEndSelectors('tx-recorrente-mes', 'tx-recorrente-ano', activeStartMonth, false);
  updateInstallmentPreview();
}

/**
 * Alterna entre Valor Recorrente (escolher Mês e Ano) e Parcelamento (1x até 36x) no modal Novo Lançamento
 */
window.onTxRecorrenteToggle = function() {
  const isRec = !!document.getElementById('tx-recorrente')?.checked;
  const parceladoFields = document.getElementById('tx-parcelado-fields');
  const recorrenteFields = document.getElementById('tx-recorrente-fields');
  const modePill = document.getElementById('tx-mode-pill');
  const instGroup = document.getElementById('tx-installment-group');
  const card = getTxSelectedCard();

  if (isRec) {
    if (parceladoFields) parceladoFields.classList.add('hidden');
    if (recorrenteFields) recorrenteFields.classList.remove('hidden');
    if (modePill) {
      modePill.textContent = 'Recorrente (Mensal)';
      modePill.className = 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-100 text-teal-800 border border-teal-200 shrink-0';
    }
    if (instGroup) {
      instGroup.classList.remove('bg-slate-50', 'border-slate-200', 'bg-indigo-50/60', 'border-indigo-200');
      instGroup.classList.add('bg-teal-50/70', 'border-teal-200');
    }
    const startMonth = document.getElementById('tx-mes')?.value || currentMonth;
    syncRecurrenceEndSelectors('tx-recorrente-mes', 'tx-recorrente-ano', startMonth, false);
  } else {
    if (parceladoFields) parceladoFields.classList.remove('hidden');
    if (recorrenteFields) recorrenteFields.classList.add('hidden');
    if (modePill) {
      modePill.textContent = 'Parcelado / Único';
      modePill.className = 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-200/80 text-slate-600 shrink-0';
    }
    if (instGroup) {
      instGroup.classList.remove('bg-teal-50/70', 'border-teal-200');
      if (card) {
        instGroup.classList.remove('bg-slate-50', 'border-slate-200');
        instGroup.classList.add('bg-indigo-50/60', 'border-indigo-200');
      } else {
        instGroup.classList.remove('bg-indigo-50/60', 'border-indigo-200');
        instGroup.classList.add('bg-slate-50', 'border-slate-200');
      }
    }
  }

  updateInstallmentPreview();
};

window.onTxPaymentMethodChange = function() {
  const txId = document.getElementById('tx-id')?.value;
  const card = getTxSelectedCard();
  syncTxCardFieldsUI(card, {
    preserveMonth: !!txId,
    preserveDate: false
  });
};

window.onTxMonthChange = function() {
  const mesSelect = document.getElementById('tx-mes');
  const dataInput = document.getElementById('tx-data');
  const txId = document.getElementById('tx-id')?.value;
  const card = getTxSelectedCard();

  if (card && mesSelect && dataInput) {
    // Quando for cartão, a data de vencimento acompanha o dia de vencimento do cartão no mês escolhido
    dataInput.value = buildDateForMonth(mesSelect.value, card.diaVencimento || 10);
    syncTxCardFieldsUI(card, { preserveMonth: true, preserveDate: true });
    return;
  }

  if (mesSelect && dataInput && !txId) {
    const currentDay = dataInput.value && dataInput.value.includes('-')
      ? parseInt(dataInput.value.split('-')[2], 10)
      : new Date().getDate();
    dataInput.value = buildDateForMonth(mesSelect.value, currentDay);
  }
  const tipo = document.querySelector('input[name="tx-tipo"]:checked')?.value;
  if (tipo === 'terceiros') {
    populateTerceiroCardOptions(document.getElementById('tx-terceiro-cartao')?.value);
  }
  syncRecurrenceEndSelectors('tx-recorrente-mes', 'tx-recorrente-ano', mesSelect?.value || currentMonth, false);
  updateInstallmentPreview();
};

function openTransactionModal(defaultType = null, txIdToEdit = null, prefill = null) {
  const modal = document.getElementById('modal-transaction');
  const title = document.getElementById('transaction-modal-title');
  const form = modal.querySelector('form');
  updatePaymentMethodDropdowns();
  form.reset();

  document.getElementById('tx-id').value = '';
  const targetMonth = (prefill && prefill.mes) ? prefill.mes : currentMonth;
  const mesSelect = document.getElementById('tx-mes');
  if (mesSelect) {
    ensureSelectHasMonthOption(mesSelect, targetMonth);
    mesSelect.value = targetMonth;
  }
  const recCheckbox = document.getElementById('tx-recorrente');
  if (recCheckbox) recCheckbox.checked = !!(prefill && prefill.recorrente);
  document.getElementById('tx-parcelas').value = (prefill && prefill.parcelas) ? String(prefill.parcelas) : '1';
  syncRecurrenceEndSelectors('tx-recorrente-mes', 'tx-recorrente-ano', targetMonth, true);
  if (prefill && prefill.recorrenciaAte && /^\d{4}-\d{2}$/.test(prefill.recorrenciaAte)) {
    const [pY, pM] = prefill.recorrenciaAte.split('-');
    const recMesEl = document.getElementById('tx-recorrente-mes');
    const recAnoEl = document.getElementById('tx-recorrente-ano');
    if (recMesEl) recMesEl.value = pM;
    if (recAnoEl && Array.from(recAnoEl.options).some((o) => o.value === pY)) recAnoEl.value = pY;
  }

  const today = new Date();
  const todayMonth = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
  const defaultDueDate = (prefill && prefill.data)
    ? prefill.data
    : (targetMonth === todayMonth ? today.toISOString().split('T')[0] : buildDateForMonth(targetMonth, 10));
  const dataInput = document.getElementById('tx-data');
  if (dataInput) dataInput.value = defaultDueDate;

  if (txIdToEdit) {
    title.textContent = 'Editar Lançamento';
    const tx = dbState.transactions.find((t) => t.id === txIdToEdit);
    if (tx) {
      document.getElementById('tx-id').value = tx.id;
      document.getElementById('tx-valor').value = formatInputDecimalBR(tx.valor);
      const txMes = tx.mes || currentMonth;
      if (mesSelect) {
        ensureSelectHasMonthOption(mesSelect, txMes);
        mesSelect.value = txMes;
      }
      if (dataInput) dataInput.value = getTransactionDueDate(tx);
      document.getElementById('tx-descricao').value = tx.descricao;
      document.getElementById('tx-categoria').value = tx.categoria;
      document.getElementById('tx-responsavel').value = tx.responsavel || 'Casa';

      const paySelect = document.getElementById('tx-formapagamento');
      if (paySelect) {
        // Caso o lançamento pertença a um cartão pausado, garante a opção disponível durante a edição
        if (tx.formaPagamento && !Array.from(paySelect.options).some((o) => o.value === tx.formaPagamento)) {
          const pausedCard = (dbState?.cards || []).find((c) => c.id === tx.formaPagamento);
          if (pausedCard) {
            const opt = document.createElement('option');
            opt.value = pausedCard.id;
            opt.textContent = `🔒 ${pausedCard.nome} (${pausedCard.titular} • Pausado)`;
            paySelect.appendChild(opt);
          }
        }
        paySelect.value = tx.formaPagamento;
      }

      const radios = form.querySelectorAll('input[name="tx-tipo"]');
      radios.forEach((r) => { if (r.value === tx.tipo) r.checked = true; });
      onTxTypeChange(tx.tipo, true);

      if (tx.tipo === 'terceiros') {
        const modo = tx.terceiroModo || 'neutro';
        const modoRadios = form.querySelectorAll('input[name="tx-terceiro-modo"]');
        modoRadios.forEach((r) => { if (r.value === modo) r.checked = true; });
        populateTerceiroCardOptions(tx.terceiroCartaoId, tx.terceiroCompraId);
        onTxTerceiroModoChange();
      }

      const statusRadios = form.querySelectorAll('input[name="tx-status"]');
      const currentStatus = tx.status || 'pendente';
      statusRadios.forEach((r) => { if (r.value === currentStatus) r.checked = true; });

      // Desabilita recorrência/parcelamento em edição individual
      document.getElementById('tx-installment-group').classList.add('hidden');
      const valorLabel = document.getElementById('tx-valor-label');
      if (valorLabel) valorLabel.textContent = 'Valor (R$)';
      syncTxCardFieldsUI(getTxSelectedCard(), { preserveMonth: true, preserveDate: true });
      populateTxReserveOptions(tx.reserveId || PRIMARY_RESERVE_ID);
      onTxCategoryChange();
    }
  } else {
    title.textContent = 'Novo Lançamento';

    const effectiveType = (prefill && prefill.tipo) ? prefill.tipo : (defaultType || 'despesa');
    const radios = form.querySelectorAll('input[name="tx-tipo"]');
    radios.forEach((r) => { if (r.value === effectiveType) r.checked = true; });
    onTxTypeChange(effectiveType, false);

    if (effectiveType === 'terceiros') {
      const preModo = (prefill && prefill.terceiroModo) ? prefill.terceiroModo : 'somar_receita';
      const modoRadios = form.querySelectorAll('input[name="tx-terceiro-modo"]');
      modoRadios.forEach((r) => { if (r.value === preModo) r.checked = true; });
      populateTerceiroCardOptions(prefill?.terceiroCartaoId || null, prefill?.terceiroCompraId || null);
      onTxTerceiroModoChange();
    }

    const statusRadios = form.querySelectorAll('input[name="tx-status"]');
    const defaultStatus = (prefill && prefill.status) ? prefill.status : 'pendente';
    statusRadios.forEach((r) => { if (r.value === defaultStatus) r.checked = true; });

    if (prefill) {
      if (prefill.valor !== undefined) document.getElementById('tx-valor').value = formatInputDecimalBR(prefill.valor);
      if (prefill.descricao) document.getElementById('tx-descricao').value = prefill.descricao;
      if (prefill.categoria) document.getElementById('tx-categoria').value = prefill.categoria;
      if (prefill.responsavel) document.getElementById('tx-responsavel').value = prefill.responsavel;
      if (prefill.formaPagamento) document.getElementById('tx-formapagamento').value = prefill.formaPagamento;
    }

    populateTxReserveOptions(prefill?.reserveId || selectedReserveId || PRIMARY_RESERVE_ID);
    onTxCategoryChange();

    syncTxCardFieldsUI(getTxSelectedCard(), {
      preserveMonth: !!(prefill && prefill.mes),
      preserveDate: !!(prefill && prefill.data)
    });
    onTxRecorrenteToggle();
  }

  updateInstallmentPreview();
  modal.classList.remove('hidden');
}

function populateTxReserveOptions(selectedId = PRIMARY_RESERVE_ID) {
  const sel = document.getElementById('tx-reserve-id');
  if (!sel) return;
  const list = getReservesList();
  sel.innerHTML = list.map((r) => `<option value="${r.id}">${escapeHTML(r.icon)} ${escapeHTML(r.name)}</option>`).join('');
  if (list.some((r) => r.id === selectedId)) sel.value = selectedId;
  else if (list[0]) sel.value = list[0].id;
}

window.onTxCategoryChange = function() {
  const cat = document.getElementById('tx-categoria')?.value || '';
  const group = document.getElementById('tx-reserve-group');
  if (!group) return;
  const list = getReservesList();
  if (isEmergencyCategory(cat) && list.length > 1) {
    const sel = document.getElementById('tx-reserve-id');
    if (sel && sel.options.length !== list.length) {
      populateTxReserveOptions(selectedReserveId || PRIMARY_RESERVE_ID);
    }
    group.classList.remove('hidden');
  } else {
    group.classList.add('hidden');
  }
};

function closeTransactionModal() {
  const modal = document.getElementById('modal-transaction');
  if (modal) modal.classList.add('hidden');
}

function onTxTypeChange(type, isEditing = false) {
  const catSelect = document.getElementById('tx-categoria');
  const installmentGroup = document.getElementById('tx-installment-group');
  const terceiroOptions = document.getElementById('tx-terceiro-options');
  const paidLabel = document.getElementById('tx-status-paid-label');
  const respSelect = document.getElementById('tx-responsavel');

  if (paidLabel) {
    paidLabel.textContent = (type === 'receita' || type === 'terceiros') ? '✅ Já Recebido' : '✅ Já Pago';
  }

  if (installmentGroup) {
    if (isEditing) installmentGroup.classList.add('hidden');
    else installmentGroup.classList.remove('hidden');
  }

  if (type === 'terceiros') {
    if (terceiroOptions) terceiroOptions.classList.remove('hidden');
    if (!isEditing) {
      catSelect.value = getCategoryNameByRole('terceiros', 'Terceiros / Empréstimos');
      if (respSelect) respSelect.value = 'Terceiros';
    }
    populateTerceiroCardOptions();
    onTxTerceiroModoChange();
  } else {
    if (terceiroOptions) terceiroOptions.classList.add('hidden');
    if (type === 'receita') {
      if (!isEditing) {
        const preferredSalary = currentUser === 'Victor'
          ? (getAllCategories().find((c) => c.id === 'cat_salario_victor')?.name || 'Salário Victor')
          : (getAllCategories().find((c) => c.id === 'cat_salario_rafaela')?.name || 'Salário Rafaela');
        if (Array.from(catSelect.options).some((o) => o.value === preferredSalary)) {
          catSelect.value = preferredSalary;
        }
        if (getTxSelectedCard()) {
          const paySelect = document.getElementById('tx-formapagamento');
          if (paySelect) paySelect.value = 'pix';
          syncTxCardFieldsUI(null, { preserveMonth: false, preserveDate: false });
        }
      }
    } else {
      if (!isEditing) {
        const emgCat = getEmergencyCategoryName();
        if (Array.from(catSelect.options).some((o) => o.value === emgCat)) {
          catSelect.value = emgCat;
        }
      }
    }
  }
  onTxCategoryChange();
  updateInstallmentPreview();
}

function updateInstallmentPreview() {
  const isEditing = !!(document.getElementById('tx-id')?.value);
  const isRec = !isEditing && !!document.getElementById('tx-recorrente')?.checked;
  const qty = parseInt(document.getElementById('tx-parcelas')?.value || '1', 10);
  const valTotal = parseDecimalBR(document.getElementById('tx-valor')?.value || '0') || 0;
  const preview = document.getElementById('tx-installment-preview');
  const valorLabel = document.getElementById('tx-valor-label');

  if (valorLabel) {
    if (isEditing) {
      valorLabel.textContent = 'Valor (R$)';
    } else if (isRec) {
      valorLabel.textContent = 'Valor Mensal (R$)';
    } else if (qty > 1) {
      valorLabel.textContent = 'Valor Total (R$)';
    } else {
      valorLabel.textContent = 'Valor (R$)';
    }
  }

  if (!preview) return;

  const startMonth = document.getElementById('tx-mes')?.value || currentMonth;
  const startObj = buildMonthObject(startMonth);
  const startShort = startObj ? startObj.short : startMonth;
  const card = getTxSelectedCard();
  const tipo = document.querySelector('input[name="tx-tipo"]:checked')?.value || 'despesa';
  const dueDateVal = document.getElementById('tx-data')?.value || buildDateForMonth(startMonth, card?.diaVencimento || 10);

  if (isRec) {
    const recMes = document.getElementById('tx-recorrente-mes')?.value || '12';
    const recAno = document.getElementById('tx-recorrente-ano')?.value || startMonth.split('-')[0];
    const endMonth = `${recAno}-${recMes}`;
    const range = getRecurrenceMonthRange(startMonth, endMonth);

    if (!range.valid) {
      preview.className = 'text-[11px] text-rose-600 font-semibold';
      preview.textContent = range.reason === 'too_many'
        ? 'O limite máximo para recorrência é de 60 meses.'
        : `Escolha um Mês/Ano final igual ou posterior a ${startShort}.`;
      return;
    }

    preview.className = 'text-[11px] text-teal-800';
    const endObj = buildMonthObject(endMonth);
    const endShort = endObj ? endObj.short : endMonth;
    const monthsText = `${range.count} ${range.count === 1 ? 'mês' : 'meses'}`;
    const totalAcum = Math.round(valTotal * range.count * 100) / 100;
    const valChunk = valTotal > 0 ? ` de <strong>${formatBRL(valTotal)}/mês</strong>` : '';
    const acumChunk = valTotal > 0 && range.count > 1 ? ` • total ${formatBRL(totalAcum)}` : '';

    const descVal = document.getElementById('tx-descricao')?.value.trim() || '';
    const formaPag = document.getElementById('tx-formapagamento')?.value || 'pix';
    const dupCheck = descVal
      ? findRecurringDuplicatesInMonths(range.months, { tipo, descricao: descVal, formaPagamento: formaPag })
      : { existingMonths: [], newMonths: range.months };
    let dupWarningHtml = '';
    if (dupCheck.existingMonths.length > 0) {
      const existingList = formatMonthsPreviewList(dupCheck.existingMonths);
      dupWarningHtml = dupCheck.newMonths.length === 0
        ? `<span class="block mt-1 text-rose-600 font-bold"><i class="fa-solid fa-triangle-exclamation mr-1"></i>Já existe "${escapeHTML(descVal)}" em todos os meses deste período (${existingList}).</span>`
        : `<span class="block mt-1 text-amber-700 font-semibold"><i class="fa-solid fa-triangle-exclamation mr-1"></i>Já existe em ${dupCheck.existingMonths.length} mês(es) (${existingList}) — eles serão pulados para evitar duplicidade.</span>`;
    }

    if (card && tipo === 'despesa') {
      const dueDayText = card.diaVencimento ? `, venc. todo dia ${card.diaVencimento}` : '';
      preview.innerHTML = `Valor recorrente${valChunk} na fatura do <strong>${escapeHTML(card.nome)}</strong> por <strong>${monthsText}</strong> (de <strong>${startShort}</strong> até <strong>${endShort}</strong>${dueDayText}${acumChunk}).${dupWarningHtml}`;
    } else {
      preview.innerHTML = `Valor recorrente${valChunk} repetido por <strong>${monthsText}</strong> (de <strong>${startShort}</strong> até <strong>${endShort}</strong>${acumChunk}).${dupWarningHtml}`;
    }
    return;
  }

  preview.className = 'text-[11px] text-slate-500';

  if (qty <= 1) {
    if (card && tipo === 'despesa') {
      const valChunk = valTotal > 0 ? `<strong>1x de ${formatBRL(valTotal)}</strong>` : 'o lançamento';
      preview.innerHTML = `Será adicionado ${valChunk} na fatura do <strong>${escapeHTML(card.nome)}</strong> em <strong>${startShort}</strong> (venc. ${formatDateBr(dueDateVal)}).`;
    } else {
      preview.textContent = 'Lançamento único no mês selecionado.';
    }
    return;
  }

  const endMonth = computeOffsetMonthId(startMonth, qty - 1);
  const endObj = buildMonthObject(endMonth);
  const endShort = endObj ? endObj.short : endMonth;
  const parcelVal = valTotal > 0 ? Math.round((valTotal / qty) * 100) / 100 : 0;

  if (card && tipo === 'despesa') {
    const dueDayText = card.diaVencimento ? `, venc. todo dia ${card.diaVencimento}` : '';
    preview.innerHTML = `Serão adicionadas <strong>${qty} parcelas de ${formatBRL(parcelVal)}</strong> na fatura do <strong>${escapeHTML(card.nome)}</strong> (de <strong>${startShort}</strong> até <strong>${endShort}</strong>${dueDayText}).`;
  } else {
    preview.innerHTML = `Serão geradas <strong>${qty} parcelas de ${formatBRL(parcelVal)}</strong> (de <strong>${startShort}</strong> até <strong>${endShort}</strong>).`;
  }
}

// Ouvintes para atualizar preview de parcelas / recorrência ao digitar valor ou descrição
document.getElementById('tx-valor')?.addEventListener('input', updateInstallmentPreview);
document.getElementById('tx-descricao')?.addEventListener('input', updateInstallmentPreview);

/**
 * Aplica edição de lançamento de conta fixa vinda do Extrato conforme escopo escolhido
 */
function applyFixedTransactionEditWithScope(txId, originalTx, updatedFields, scope) {
  const existingIdx = dbState.transactions.findIndex((t) => t.id === txId);
  if (existingIdx < 0) return;

  const newDueDate = updatedFields.dataVencimento || updatedFields.data;
  const newDay = parseInt((newDueDate || '2026-11-10').split('-')[2], 10) || 10;
  const origDesc = (originalTx.descricao || '').toLowerCase().trim();
  const hasRecGroup = !!originalTx.recorrenciaId;
  const matchedBill = hasRecGroup ? null : (dbState.recurringBills || []).find((b) => txMatchesRecurringBill(originalTx, b));

  // Atualiza o próprio lançamento
  dbState.transactions[existingIdx] = {
    ...dbState.transactions[existingIdx],
    ...updatedFields
  };

  if (scope === 'only_current') {
    if (matchedBill && updatedFields.mes) {
      if (!matchedBill.monthlyOverrides) matchedBill.monthlyOverrides = {};
      matchedBill.monthlyOverrides[updatedFields.mes] = {
        descricao: updatedFields.descricao,
        diaVencimento: newDay,
        valor: updatedFields.valor,
        categoria: updatedFields.categoria,
        responsavel: updatedFields.responsavel
      };
    }
    closeTransactionModal();
    saveDatabase(currentUser);
    showToast('Lançamento atualizado apenas neste mês!', 'success');
    return;
  }

  const refMonth = updatedFields.mes || originalTx.mes || currentMonth;

  if (matchedBill) {
    if (scope === 'from_current') {
      if (!matchedBill.monthlyOverrides) matchedBill.monthlyOverrides = {};
      MONTHS_LIST.forEach((m) => {
        if (m.id < refMonth && !matchedBill.monthlyOverrides[m.id]) {
          matchedBill.monthlyOverrides[m.id] = {
            descricao: matchedBill.descricao,
            diaVencimento: matchedBill.diaVencimento,
            valor: matchedBill.valor,
            categoria: matchedBill.categoria,
            responsavel: matchedBill.responsavel
          };
        } else if (m.id >= refMonth && matchedBill.monthlyOverrides[m.id]) {
          delete matchedBill.monthlyOverrides[m.id];
        }
      });
    } else {
      matchedBill.monthlyOverrides = {};
    }
    matchedBill.descricao = updatedFields.descricao;
    matchedBill.diaVencimento = newDay;
    matchedBill.valor = updatedFields.valor;
    matchedBill.categoria = updatedFields.categoria;
    matchedBill.responsavel = updatedFields.responsavel;
  }

  let updatedCount = 1;
  dbState.transactions.forEach((other) => {
    if (other.id === txId || other.parcelaId) return;
    if (scope === 'from_current' && other.mes < refMonth) return;

    const matchesRecGroup = hasRecGroup && other.recorrenciaId === originalTx.recorrenciaId;
    const matchesBill = !hasRecGroup && matchedBill && txMatchesRecurringBill(other, matchedBill, originalTx.descricao);
    const matchesDesc = !hasRecGroup && other.tipo === originalTx.tipo && (other.descricao || '').toLowerCase().trim() === origDesc;

    if (matchesRecGroup || matchesBill || matchesDesc) {
      const targetDate = buildDateForMonth(other.mes || refMonth, newDay);
      other.valor = updatedFields.valor;
      other.descricao = updatedFields.descricao;
      other.categoria = updatedFields.categoria;
      other.responsavel = updatedFields.responsavel;
      other.formaPagamento = updatedFields.formaPagamento;
      other.data = targetDate;
      other.dataVencimento = targetDate;
      if (matchedBill) other.recurringBillId = matchedBill.id;
      updatedCount++;
    }
  });

  closeTransactionModal();
  saveDatabase(currentUser);
  const labelScope = scope === 'all_months' ? 'TODOS os meses' : `de ${refMonth} em diante`;
  showToast(`Valor recorrente replicado para ${labelScope} (${updatedCount} lançamentos)! 🎉`, 'success');
}

function handleSaveTransaction(e) {
  e.preventDefault();
  if (isSavingTransaction) return;

  const txId = document.getElementById('tx-id').value;
  const tipo = document.querySelector('input[name="tx-tipo"]:checked')?.value || 'despesa';
  const status = document.querySelector('input[name="tx-status"]:checked')?.value || 'pendente';
  const valorTotal = parseDecimalBR(document.getElementById('tx-valor').value);
  const mesInicial = document.getElementById('tx-mes').value;
  const rawDataVencimento = document.getElementById('tx-data')?.value || buildDateForMonth(mesInicial, 10);
  const descricao = document.getElementById('tx-descricao').value.trim();
  const categoria = document.getElementById('tx-categoria').value;
  const responsavel = document.getElementById('tx-responsavel').value;
  const formaPagamento = document.getElementById('tx-formapagamento').value;
  const selectedReserveForTx = isEmergencyCategory(categoria)
    ? (document.getElementById('tx-reserve-id')?.value || PRIMARY_RESERVE_ID)
    : null;
  const isRecorrente = !txId && !!document.getElementById('tx-recorrente')?.checked;
  const parcelas = isRecorrente ? 1 : Math.min(36, Math.max(1, parseInt(document.getElementById('tx-parcelas').value || '1', 10)));
  const selectedCard = (dbState?.cards || []).find((c) => c.id === formaPagamento) || null;

  // Campos específicos de Terceiros
  let terceiroModo = null;
  let terceiroCartaoId = null;
  let terceiroCompraId = null;

  if (tipo === 'terceiros') {
    terceiroModo = document.querySelector('input[name="tx-terceiro-modo"]:checked')?.value || 'somar_receita';
    if (terceiroModo === 'abater_cartao') {
      terceiroCartaoId = document.getElementById('tx-terceiro-cartao')?.value || null;
      terceiroCompraId = document.getElementById('tx-terceiro-compra')?.value || null;
      if (!terceiroCartaoId) {
        showToast('Selecione o cartão que receberá o abatimento!', 'warning');
        return;
      }
    }
  }

  if (!descricao || isNaN(valorTotal) || valorTotal <= 0) {
    showToast('Preencha um valor (ex: 150,75) e descrição válidos!', 'warning');
    return;
  }

  // Se for cartão com dia de vencimento configurado, a data segue rigorosamente o vencimento do cartão
  const parsedInputDay = parseInt((rawDataVencimento || '2026-11-10').split('-')[2], 10) || 10;
  const dueDay = (selectedCard && selectedCard.diaVencimento) ? selectedCard.diaVencimento : parsedInputDay;
  const dataVencimento = (selectedCard && selectedCard.diaVencimento)
    ? buildDateForMonth(mesInicial, dueDay)
    : rawDataVencimento;

  // Caso 1: Edição de Lançamento Existente
  if (txId) {
    const existingIdx = dbState.transactions.findIndex((t) => t.id === txId);
    if (existingIdx >= 0) {
      const originalTx = { ...dbState.transactions[existingIdx] };
      const updatedFields = {
        tipo,
        status,
        valor: valorTotal,
        mes: mesInicial,
        data: dataVencimento,
        dataVencimento: dataVencimento,
        descricao,
        categoria,
        responsavel,
        formaPagamento,
        lancadoPor: currentUser,
        terceiroModo: tipo === 'terceiros' ? terceiroModo : null,
        terceiroCartaoId: tipo === 'terceiros' ? terceiroCartaoId : null,
        terceiroCompraId: tipo === 'terceiros' ? terceiroCompraId : null,
        reserveId: selectedReserveForTx
      };

      // Se for uma conta fixa / valor recorrente, pergunta se deseja replicar alterações para os demais meses
      if (isFixedBillTransaction(originalTx)) {
        const mObj = MONTHS_LIST.find((m) => m.id === mesInicial);
        const monthLabel = mObj ? mObj.label : mesInicial;
        const summaryHtml = `
          Você alterou o lançamento recorrente <strong>${escapeHTML(descricao)}</strong> para
          <strong>${formatBRL(valorTotal)}</strong> (vencimento <strong>${formatDateBr(dataVencimento)}</strong>).<br>
          <span class="text-slate-500 mt-1 block">Deseja replicar essas alterações para todos os meses ou manter apenas em <strong>${monthLabel}</strong>?</span>
        `;
        openReplicateFixedModal(summaryHtml, mesInicial, (scope) => {
          applyFixedTransactionEditWithScope(txId, originalTx, updatedFields, scope);
        });
        return;
      }

      isSavingTransaction = true;
      try {
        dbState.transactions[existingIdx] = {
          ...dbState.transactions[existingIdx],
          ...updatedFields
        };
        ensureMonthsSetup();
        initMonthsSelector();
        closeTransactionModal();
        saveDatabase(currentUser);
        showToast('Lançamento atualizado com sucesso!', 'success');
      } finally {
        setTimeout(() => { isSavingTransaction = false; }, 300);
      }
      return;
    }
  }

  const baseTimestamp = Date.now();

  // Caso 2A: Valor Recorrente (mesmo valor integral repetido mensalmente até Mês/Ano escolhido)
  if (isRecorrente) {
    const recMes = document.getElementById('tx-recorrente-mes')?.value || '12';
    const recAno = document.getElementById('tx-recorrente-ano')?.value || mesInicial.split('-')[0];
    const mesFinal = `${recAno}-${recMes}`;
    const range = getRecurrenceMonthRange(mesInicial, mesFinal);

    if (!range.valid) {
      showToast(
        range.reason === 'too_many'
          ? 'O limite máximo para recorrência é de 60 meses.'
          : 'O mês/ano final da recorrência deve ser igual ou posterior ao mês de referência!',
        'warning'
      );
      return;
    }

    // Proteção contra lançamentos duplicados nos meses do período selecionado
    const dupCheck = findRecurringDuplicatesInMonths(range.months, {
      tipo,
      descricao,
      formaPagamento
    });
    if (dupCheck.existingMonths.length > 0) {
      const existingList = formatMonthsPreviewList(dupCheck.existingMonths);
      if (dupCheck.newMonths.length === 0) {
        showToast(
          `"${descricao}" já está lançado em todos os meses deste período (${existingList}). Para alterar o valor, edite no Extrato e replique.`,
          'warning'
        );
        return;
      }
      const proceed = confirm(
        `"${descricao}" já existe em ${dupCheck.existingMonths.length} mês(es) deste período (${existingList}).\n\nDeseja pular os meses já existentes e lançar apenas nos ${dupCheck.newMonths.length} mês(es) restantes sem duplicar?`
      );
      if (!proceed) return;
    }

    isSavingTransaction = true;
    try {
      const monthsToCreate = dupCheck.newMonths;
      const recorrenciaId = selectedCard
        ? `rec_card_${selectedCard.id}_${baseTimestamp}`
        : `rec_tx_${baseTimestamp}`;

      monthsToCreate.forEach((targetMonth, i) => {
        const targetDueDate = buildDateForMonth(targetMonth, dueDay);
        const rTx = {
          id: `${selectedCard && tipo === 'despesa' ? 'tx_card' : 'tx'}_rec_${baseTimestamp}_${i + 1}`,
          tipo,
          status: targetMonth === mesInicial ? status : 'pendente',
          valor: valorTotal,
          mes: targetMonth,
          data: targetDueDate,
          dataVencimento: targetDueDate,
          descricao,
          categoria,
          responsavel,
          formaPagamento,
          lancadoPor: currentUser,
          parcelasTotal: 1,
          parcelaAtual: 1,
          recorrente: true,
          recorrenciaId: recorrenciaId,
          recorrenciaAte: mesFinal
        };
        if (tipo === 'terceiros') {
          rTx.terceiroModo = terceiroModo;
          rTx.terceiroCartaoId = terceiroCartaoId;
          rTx.terceiroCompraId = targetMonth === mesInicial ? terceiroCompraId : null;
        }
        if (selectedReserveForTx) {
          rTx.reserveId = selectedReserveForTx;
        }
        dbState.transactions.push(rTx);
      });

      ensureMonthsSetup();
      initMonthsSelector();
      closeTransactionModal();
      saveDatabase(currentUser);

      const endObj = buildMonthObject(mesFinal);
      const endShort = endObj ? endObj.short : mesFinal;
      const skippedNote = dupCheck.existingMonths.length > 0 ? ` (${dupCheck.existingMonths.length} já existente(s) pulado(s))` : '';
      if (selectedCard && tipo === 'despesa') {
        showToast(
          `Valor recorrente de ${formatBRL(valorTotal)}/mês adicionado na fatura do ${selectedCard.nome} por ${monthsToCreate.length} ${monthsToCreate.length === 1 ? 'mês' : 'meses'} (até ${endShort})${skippedNote}! 💳`,
          'success'
        );
      } else {
        showToast(
          `Valor recorrente de ${formatBRL(valorTotal)}/mês salvo por ${monthsToCreate.length} ${monthsToCreate.length === 1 ? 'mês' : 'meses'} (até ${endShort})${skippedNote}! 🔁`,
          'success'
        );
      }
    } finally {
      setTimeout(() => { isSavingTransaction = false; }, 300);
    }
    return;
  }

  // Caso 2B: Novo Lançamento À Vista (1x) ou Parcelado (2x até 36x)
  isSavingTransaction = true;
  try {
    const baseParcel = Math.round((valorTotal / parcelas) * 100) / 100;

    if (parcelas <= 1) {
      const newTx = {
        id: (selectedCard && tipo === 'despesa' ? 'tx_card_' : 'tx_') + baseTimestamp,
        tipo,
        status,
        valor: valorTotal,
        mes: mesInicial,
        data: dataVencimento,
        dataVencimento: dataVencimento,
        descricao,
        categoria,
        responsavel,
        formaPagamento,
        lancadoPor: currentUser,
        parcelasTotal: 1,
        parcelaAtual: 1,
        recorrente: false
      };
      if (tipo === 'terceiros') {
        newTx.terceiroModo = terceiroModo;
        newTx.terceiroCartaoId = terceiroCartaoId;
        newTx.terceiroCompraId = terceiroCompraId;
      }
      if (selectedReserveForTx) {
        newTx.reserveId = selectedReserveForTx;
      }
      dbState.transactions.push(newTx);
    } else {
      const parcelaId = selectedCard
        ? `parc_card_${selectedCard.id}_${baseTimestamp}`
        : `parc_${baseTimestamp}`;

      for (let i = 0; i < parcelas; i++) {
        const targetMonth = getNextMonthString(mesInicial, i);
        const targetDueDate = buildDateForMonth(targetMonth, dueDay);
        const valorParcela = i === parcelas - 1
          ? Math.round((valorTotal - baseParcel * (parcelas - 1)) * 100) / 100
          : baseParcel;

        const pTx = {
          id: `${selectedCard && tipo === 'despesa' ? 'tx_card' : 'tx'}_${baseTimestamp}_${i + 1}`,
          tipo,
          status: i === 0 ? status : 'pendente',
          valor: valorParcela,
          mes: targetMonth,
          data: targetDueDate,
          dataVencimento: targetDueDate,
          descricao: `${descricao} (${i + 1}/${parcelas})`,
          categoria,
          responsavel,
          formaPagamento,
          lancadoPor: currentUser,
          parcelasTotal: parcelas,
          parcelaAtual: i + 1,
          parcelaId: parcelaId,
          recorrente: false
        };
        if (tipo === 'terceiros') {
          pTx.terceiroModo = terceiroModo;
          pTx.terceiroCartaoId = terceiroCartaoId;
          pTx.terceiroCompraId = i === 0 ? terceiroCompraId : null;
        }
        if (selectedReserveForTx) {
          pTx.reserveId = selectedReserveForTx;
        }
        dbState.transactions.push(pTx);
      }
    }

    ensureMonthsSetup();
    initMonthsSelector();
    closeTransactionModal();
    saveDatabase(currentUser);

    if (selectedCard && tipo === 'despesa') {
      const startObj = buildMonthObject(mesInicial);
      const startShort = startObj ? startObj.short : mesInicial;
      showToast(
        parcelas > 1
          ? `${parcelas} parcelas de ${formatBRL(baseParcel)} adicionadas na fatura do ${selectedCard.nome} a partir de ${startShort}! 💳`
          : `Lançamento adicionado na fatura do ${selectedCard.nome} (${startShort})! 💳`,
        'success'
      );
    } else {
      showToast(parcelas > 1 ? `${parcelas} parcelas projetadas com sucesso!` : 'Lançamento salvo com sucesso!', 'success');
    }
  } finally {
    setTimeout(() => { isSavingTransaction = false; }, 300);
  }
}

function confirmDeleteTransaction(txId) {
  const tx = dbState.transactions.find((t) => t.id === txId);
  if (!tx) return;

  if (tx.adiantamentoId) {
    revertAdvanceInvoice(tx.adiantamentoId);
    return;
  }

  if (tx.parcelaId) {
    const sameGroup = dbState.transactions.filter((t) => t.parcelaId === tx.parcelaId);
    if (sameGroup.length > 1) {
      if (confirm(`Este lançamento faz parte de uma compra parcelada (${tx.descricao}). Deseja excluir TODAS as parcelas deste grupo? (Clique Cancelar para excluir apenas esta parcela)`)) {
        dbState.transactions = dbState.transactions.filter((t) => t.parcelaId !== tx.parcelaId);
        saveDatabase(currentUser);
        showToast('Todas as parcelas foram excluídas.', 'info');
        return;
      }
    }
  }

  if (tx.recorrenciaId) {
    const sameRecGroup = dbState.transactions.filter((t) => t.recorrenciaId === tx.recorrenciaId);
    if (sameRecGroup.length > 1) {
      if (confirm(`Este lançamento faz parte de um valor recorrente (${tx.descricao}). Deseja excluir TODAS as ${sameRecGroup.length} repetições deste grupo? (Clique Cancelar para excluir apenas este mês)`)) {
        dbState.transactions = dbState.transactions.filter((t) => t.recorrenciaId !== tx.recorrenciaId);
        saveDatabase(currentUser);
        showToast('Todos os lançamentos recorrentes do grupo foram excluídos.', 'info');
        return;
      }
    }
  }

  if (confirm(`Deseja excluir "${tx.descricao}" no valor de ${formatBRL(tx.valor)}?`)) {
    dbState.transactions = dbState.transactions.filter((t) => t.id !== txId);
    saveDatabase(currentUser);
    showToast('Lançamento excluído!', 'info');
  }
}


// ============================================================
// 11. MODAL: ADICIONAR / EDITAR CARTÕES & COFRE
// ============================================================

function openCardModal(cardIdToEdit = null) {
  const modal = document.getElementById('modal-card');
  const form = modal.querySelector('form');
  form.reset();

  const title = document.getElementById('card-modal-title');
  const deleteBtn = document.getElementById('card-delete-btn');

  document.getElementById('card-id').value = '';
  document.getElementById('card-cor').value = '#009EE3';
  const fechInput = document.getElementById('card-fechamento');
  const vencInput = document.getElementById('card-vencimento');
  if (fechInput) fechInput.value = '';
  if (vencInput) vencInput.value = '';

  // Reset seção de faturas em aberto
  const chk = document.getElementById('card-has-installments');
  const fields = document.getElementById('card-installments-fields');
  if (chk) chk.checked = false;
  if (fields) fields.classList.add('hidden');
  const descInput = document.getElementById('card-installments-desc');
  const valInput = document.getElementById('card-installments-val');
  const qtyInput = document.getElementById('card-installments-qty');
  const startSelect = document.getElementById('card-installments-start');
  const catSelect = document.getElementById('card-installments-cat');
  if (descInput) descInput.value = '';
  if (valInput) valInput.value = '';
  if (qtyInput) qtyInput.value = '12';
  if (startSelect) startSelect.value = currentMonth;
  if (catSelect) catSelect.value = 'Outros';
  updateCardInstallmentPreview();

  if (cardIdToEdit) {
    title.textContent = 'Editar Cartão / Dívida';
    deleteBtn.classList.remove('hidden');

    const card = dbState.cards.find((c) => c.id === cardIdToEdit);
    if (card) {
      document.getElementById('card-id').value = card.id;
      document.getElementById('card-nome').value = card.nome;
      document.getElementById('card-titular').value = card.titular;
      document.getElementById('card-status').value = card.status;
      document.getElementById('card-saldo').value = card.status === 'ativo' ? (card.limite || 0) : (card.saldoReferencia || 0);
      document.getElementById('card-cor').value = card.cor || '#009EE3';
      document.getElementById('card-obs').value = card.obs || '';
      if (fechInput) fechInput.value = card.diaFechamento || '';
      if (vencInput) vencInput.value = card.diaVencimento || '';

      onCardStatusChange(card.status);
    }
  } else {
    title.textContent = 'Novo Cartão';
    deleteBtn.classList.add('hidden');
    onCardStatusChange('ativo');
  }

  modal.classList.remove('hidden');
}

function closeCardModal() {
  document.getElementById('modal-card').classList.add('hidden');
}

function onCardStatusChange(status) {
  const balanceLabel = document.getElementById('card-balance-label');
  const balanceHint = document.getElementById('card-balance-hint');

  if (status === 'ativo') {
    balanceLabel.textContent = 'Limite do Cartão (R$)';
    balanceHint.textContent = 'Entra no fluxo mensal operacional e no cálculo do Saldo Livre.';
  } else {
    balanceLabel.textContent = 'Saldo de Referência / Dívida Congelada (R$)';
    balanceHint.textContent = 'Ficará isolado no Cofre de Regularização sem descontar do Saldo Livre.';
  }
}

function setCardColor(hex) {
  document.getElementById('card-cor').value = hex;
}

function toggleCardInstallmentFields(checked) {
  const fields = document.getElementById('card-installments-fields');
  if (fields) {
    if (checked) {
      fields.classList.remove('hidden');
      updateCardInstallmentPreview();
    } else {
      fields.classList.add('hidden');
    }
  }
}

function updateCardInstallmentPreview() {
  const val = parseFloat(document.getElementById('card-installments-val')?.value || '0');
  const qty = parseInt(document.getElementById('card-installments-qty')?.value || '12', 10);
  const startMonth = document.getElementById('card-installments-start')?.value || currentMonth;
  const preview = document.getElementById('card-installments-preview');
  if (!preview) return;

  if (val <= 0 || isNaN(val) || qty <= 0 || isNaN(qty)) {
    preview.textContent = 'Informe o valor e a quantidade de parcelas.';
    return;
  }

  const total = val * qty;
  const startIdx = MONTHS_LIST.findIndex((m) => m.id === startMonth);
  let rangeText = '';
  if (startIdx >= 0) {
    const endIdx = Math.min(startIdx + qty - 1, MONTHS_LIST.length - 1);
    rangeText = `de ${MONTHS_LIST[startIdx].short} até ${MONTHS_LIST[endIdx].short}`;
  }

  preview.innerHTML = `Serão geradas <strong>${qty}x de ${formatBRL(val)}</strong> (Total: <strong class="text-indigo-900">${formatBRL(total)}</strong>) ${rangeText}.`;
}

function applyInstallmentTotalToBalance() {
  const val = parseFloat(document.getElementById('card-installments-val')?.value || '0');
  const qty = parseInt(document.getElementById('card-installments-qty')?.value || '12', 10);
  if (val > 0 && qty > 0) {
    const total = (val * qty).toFixed(2);
    const saldoInput = document.getElementById('card-saldo');
    if (saldoInput) {
      saldoInput.value = total;
      showToast(`Saldo de referência preenchido com ${formatBRL(total)}`, 'info');
    }
  } else {
    showToast('Informe o valor e a quantidade de parcelas primeiro.', 'warning');
  }
}

function handleSaveCard(e) {
  e.preventDefault();

  const cardId = document.getElementById('card-id').value;
  const nome = document.getElementById('card-nome').value.trim();
  const titular = document.getElementById('card-titular').value;
  const status = document.getElementById('card-status').value;
  const saldoParsed = parseDecimalBR(document.getElementById('card-saldo').value);
  const saldo = isNaN(saldoParsed) ? 0 : saldoParsed;
  const cor = document.getElementById('card-cor').value;
  const obs = document.getElementById('card-obs').value.trim();
  const fechRaw = parseInt(document.getElementById('card-fechamento')?.value || '', 10);
  const vencRaw = parseInt(document.getElementById('card-vencimento')?.value || '', 10);
  const diaFechamento = (!isNaN(fechRaw) && fechRaw >= 1 && fechRaw <= 31) ? fechRaw : null;
  const diaVencimento = (!isNaN(vencRaw) && vencRaw >= 1 && vencRaw <= 31) ? vencRaw : null;

  if (!nome) {
    showToast('Informe o nome do cartão!', 'warning');
    return;
  }

  let finalId = cardId;
  if (!finalId) {
    finalId = 'c_' + Date.now();
  }

  const prevCard = dbState.cards.find((c) => c.id === finalId);
  const wasActive = prevCard ? prevCard.status === 'ativo' : true;

  const cardObj = {
    id: finalId,
    nome,
    titular,
    status,
    cor,
    obs,
    diaFechamento,
    diaVencimento,
    limite: status === 'ativo' ? saldo : 0,
    saldoReferencia: status === 'pausado' ? saldo : 0
  };

  const existingIdx = dbState.cards.findIndex((c) => c.id === finalId);
  if (existingIdx >= 0) {
    dbState.cards[existingIdx] = cardObj;
  } else {
    dbState.cards.push(cardObj);
  }

  // Lançar faturas em aberto parceladas (ex: Inter 12x de R$ 282,23)
  const hasInstallments = document.getElementById('card-has-installments')?.checked;
  if (hasInstallments) {
    const instVal = parseDecimalBR(document.getElementById('card-installments-val')?.value || '');
    const instQty = parseInt(document.getElementById('card-installments-qty')?.value || '12', 10);
    const instStart = document.getElementById('card-installments-start')?.value || currentMonth;
    const instDesc = document.getElementById('card-installments-desc')?.value.trim();
    const instCat = document.getElementById('card-installments-cat')?.value || 'Cartão de Crédito';

    if (!isNaN(instVal) && instVal > 0 && instQty > 0) {
      const todayStr = new Date().toISOString().split('T')[0];
      const parcelaGroup = 'parc_card_' + finalId + '_' + Date.now();

      for (let i = 0; i < instQty; i++) {
        const mId = getNextMonthString(instStart, i);
        const dueDate = buildDateForMonth(mId, diaVencimento || 10);
        dbState.transactions.push({
          id: `tx_card_${Date.now()}_${i + 1}`,
          tipo: 'despesa',
          status: 'pendente',
          valor: instVal,
          mes: mId,
          data: todayStr,
          dataVencimento: dueDate,
          descricao: `${instDesc || 'Fatura ' + nome} (${i + 1}/${instQty})`,
          categoria: instCat,
          responsavel: titular,
          formaPagamento: finalId,
          lancadoPor: currentUser,
          parcelasTotal: instQty,
          parcelaAtual: i + 1,
          parcelaId: parcelaGroup
        });
      }
      showToast(`Cartão ${nome} salvo e ${instQty} parcelas de ${formatBRL(instVal)} lançadas!`, 'success');
    }
  }

  normalizeCardLinksInDatabase();
  saveDatabase(currentUser);
  closeCardModal();

  if (wasActive && status === 'pausado') {
    showToast(`Cartão ${nome} pausado no Cofre! Faturas removidas das cobranças do Extrato e próximos meses. 🔒`, 'info');
  } else if (!wasActive && status === 'ativo') {
    showToast(`Cartão ${nome} reativado! Faturas voltaram para o Extrato e orçamento mensal. 💳`, 'success');
  } else {
    showToast(`Cartão ${nome} salvo com sucesso!`, 'success');
  }
}

function handleDeleteCard() {
  const cardId = document.getElementById('card-id').value;
  if (!cardId) return;

  const card = dbState.cards.find((c) => c.id === cardId);
  if (!card) return;

  if (confirm(`Deseja realmente remover o cartão "${card.nome}"?`)) {
    const hasCardTxs = dbState.transactions.some((t) => t.formaPagamento === cardId || getLinkedCardId(t) === cardId);
    if (hasCardTxs && confirm(`Deseja também remover todas as faturas/parcelas lançadas no cartão "${card.nome}" do Extrato e próximos meses?`)) {
      dbState.transactions = dbState.transactions.filter(
        (t) => !(t.formaPagamento === cardId || getLinkedCardId(t) === cardId)
      );
    }
    dbState.cards = dbState.cards.filter((c) => c.id !== cardId);
    saveDatabase(currentUser);
    closeCardModal();
    showToast(`Cartão ${card.nome} removido!`, 'info');
  }
}


// ============================================================
// 12. MODAL: CONFIGURAÇÕES DOS TETOS MENSAIS DE GASTOS
// ============================================================

let budgetCategoryDraft = [];

function getBudgetModalMonthSpendByCategory(includeActiveCards) {
  const monthTxs = getTransactionsForMonth(currentMonth);
  const currentSettings = getBudgetSettings();
  const tempSettings = {
    ...currentSettings,
    includeActiveCards: !!includeActiveCards
  };
  const allCardIds = new Set((dbState?.cards || []).map((c) => c.id));
  const map = {};

  monthTxs.forEach((tx) => {
    if (!isTxEligibleForBudgets(tx, tempSettings, allCardIds)) return;
    const key = (tx.categoria || '').trim().toLowerCase();
    if (!key) return;
    map[key] = (map[key] || 0) + (parseFloat(tx.valor) || 0);
  });

  Object.keys(map).forEach((k) => {
    map[k] = Math.round(map[k] * 100) / 100;
  });
  return map;
}

function buildBudgetCategoryDraftFromItems(itemsList) {
  const cats = getBudgetConfigurableCategories();
  const items = Array.isArray(itemsList) ? itemsList : [];
  const usedLegacyMultiIds = new Set();

  return cats.map((cat) => {
    const catLower = (cat.name || '').trim().toLowerCase();

    // 1. Prioriza teto dedicado (1 categoria) que corresponde exatamente a esta categoria
    let matched = items.find((item) => {
      const itemCats = Array.isArray(item.categories) ? item.categories : [];
      return itemCats.length === 1 && (itemCats[0] || '').trim().toLowerCase() === catLower;
    });

    // 2. Fallback: teto legado com múltiplas categorias (atribui apenas à primeira categoria correspondente para não duplicar o limite)
    if (!matched) {
      matched = items.find((item) => {
        if (usedLegacyMultiIds.has(item.id)) return false;
        const itemCats = Array.isArray(item.categories) ? item.categories : [];
        if (itemCats.length > 1) {
          const hit = itemCats.some((c) => (c || '').trim().toLowerCase() === catLower);
          if (hit) {
            usedLegacyMultiIds.add(item.id);
            return true;
          }
        }
        return false;
      });
    }

    const limitVal = matched ? (Math.round((parseFloat(matched.limit) || 0) * 100) / 100) : 0;
    const isChecked = matched ? (matched.active !== false && limitVal > 0) : false;

    return {
      catId: cat.id || `cat_${catLower}`,
      catName: cat.name,
      icon: cat.icon || '🏷️',
      color: cat.color || '#10b981',
      role: cat.role || null,
      isEssential: isEssentialCategory(cat),
      checked: isChecked,
      limit: limitVal,
      existingItemId: matched ? matched.id : null
    };
  });
}

function syncBudgetAlertSliderUI(rawPct) {
  const pct = Math.min(95, Math.max(50, parseInt(rawPct, 10) || 80));
  const slider = document.getElementById('budget-cfg-alert-slider');
  const badge = document.getElementById('budget-cfg-alert-badge');
  const bellLabel = document.getElementById('budget-cfg-bell-pct-label');

  if (slider) {
    slider.value = String(pct);
    const fillPct = ((pct - 50) / (95 - 50)) * 100;
    slider.style.setProperty('--slider-pct', `${fillPct.toFixed(2)}%`);
  }
  if (badge) badge.textContent = `${pct}%`;
  if (bellLabel) bellLabel.textContent = `${pct}%`;

  document.querySelectorAll('#modal-budgets .budget-alert-preset-btn').forEach((btn) => {
    const presetVal = parseInt(btn.getAttribute('data-preset'), 10);
    if (presetVal === pct) {
      btn.className = 'budget-alert-preset-btn px-2.5 py-1 rounded-xl text-xs font-bold border transition bg-amber-500 text-white border-amber-500 shadow-xs';
    } else {
      btn.className = 'budget-alert-preset-btn px-2.5 py-1 rounded-xl text-xs font-bold border transition bg-white text-slate-600 border-slate-200 hover:border-amber-300';
    }
  });
}

window.setBudgetAlertPreset = function(pct) {
  syncBudgetAlertSliderUI(pct);
};

window.onBudgetAlertSliderInput = function(val) {
  syncBudgetAlertSliderUI(val);
};

function openBudgetsModal() {
  ensureCategoriesSetup();
  ensureBudgetsSetup();

  const modal = document.getElementById('modal-budgets');
  const settings = getBudgetSettings();

  budgetCategoryDraft = buildBudgetCategoryDraftFromItems(getBudgetItems());

  syncBudgetAlertSliderUI(settings.alertThresholdPct || 80);

  const includeCardsEl = document.getElementById('budget-cfg-include-cards');
  const alertsBellEl = document.getElementById('budget-cfg-alerts-bell');
  if (includeCardsEl) includeCardsEl.checked = settings.includeActiveCards !== false;
  if (alertsBellEl) alertsBellEl.checked = settings.enableAlertsAndBell !== false;

  renderBudgetsCategoryRows();
  updateBudgetsModalKPIs();

  if (modal) modal.classList.remove('hidden');
}

function closeBudgetsModal() {
  const modal = document.getElementById('modal-budgets');
  if (modal) modal.classList.add('hidden');
}

window.openCategoriesFromBudgetsModal = function() {
  closeBudgetsModal();
  if (typeof openCategoriesModal === 'function') {
    openCategoriesModal();
  }
};

function renderBudgetsCategoryRows() {
  const container = document.getElementById('budgets-category-rows');
  if (!container) return;

  const includeCards = !!document.getElementById('budget-cfg-include-cards')?.checked;
  const spendMap = getBudgetModalMonthSpendByCategory(includeCards);

  if (budgetCategoryDraft.length === 0) {
    container.innerHTML = `
      <div class="p-6 text-center text-xs text-slate-400">
        Nenhuma categoria de despesa cadastrada. Clique em <strong>Categorias</strong> para criar.
      </div>
    `;
    return;
  }

  container.innerHTML = budgetCategoryDraft.map((row, idx) => {
    const spent = spendMap[row.catName.trim().toLowerCase()] || 0;
    const isChecked = !!row.checked;
    const hasPositiveLimit = row.limit > 0;
    const inputDisplay = hasPositiveLimit ? row.limit.toFixed(2).replace('.', ',') : '';
    const essentialBadge = row.isEssential
      ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-50 text-teal-700 border border-teal-200/80 shrink-0"><i class="fa-solid fa-shield-halved text-[9px]"></i> Essencial</span>`
      : '';

    const inputBorderClass = isChecked
      ? 'border-emerald-300 bg-emerald-50/25 text-slate-900 focus:border-emerald-500 focus:ring-emerald-500'
      : 'border-slate-200 bg-slate-50/80 text-slate-500 focus:border-emerald-400 focus:ring-emerald-400';

    return `
      <div class="flex items-center justify-between gap-3 px-4 py-3 hover:bg-slate-50/70 transition" data-budget-cat-idx="${idx}">
        <div class="flex items-center gap-3 min-w-0 flex-1">
          <input type="checkbox"
            id="budget-cat-check-${idx}"
            ${isChecked ? 'checked' : ''}
            onchange="onBudgetCategoryCheckboxChange(${idx}, this.checked)"
            class="w-4 h-4 rounded accent-blue-600 text-blue-600 focus:ring-blue-500 border-slate-300 cursor-pointer shrink-0">
          <span class="w-3 h-3 rounded-full shrink-0 shadow-2xs" style="background-color: ${escapeHTML(row.color)}"></span>
          <label for="budget-cat-check-${idx}" class="min-w-0 flex-1 cursor-pointer select-none">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="text-xs sm:text-sm font-bold ${isChecked ? 'text-slate-900' : 'text-slate-600'} truncate" id="budget-cat-title-${idx}">${escapeHTML(row.catName)}</span>
              ${essentialBadge}
            </div>
            <p class="text-[11px] text-slate-400 mt-0.5" id="budget-cat-spent-${idx}">
              Gasto no mês: ${formatBRL(spent)}
            </p>
          </label>
        </div>

        <div class="flex items-center gap-2 shrink-0">
          <span class="text-xs font-semibold text-slate-400">R$</span>
          <input type="text"
            inputmode="decimal"
            id="budget-cat-input-${idx}"
            value="${escapeHTML(inputDisplay)}"
            placeholder="0,00"
            oninput="onBudgetCategoryLimitInput(${idx}, this.value)"
            onblur="onBudgetCategoryLimitBlur(${idx})"
            class="w-28 sm:w-36 px-3 py-2 text-right text-xs sm:text-sm font-bold rounded-xl border outline-none focus:ring-2 transition ${inputBorderClass}">
        </div>
      </div>
    `;
  }).join('');
}

window.onBudgetCategoryCheckboxChange = function(idx, checked) {
  const row = budgetCategoryDraft[idx];
  if (!row) return;
  row.checked = !!checked;

  const inputEl = document.getElementById(`budget-cat-input-${idx}`);
  const titleEl = document.getElementById(`budget-cat-title-${idx}`);

  if (inputEl) {
    if (row.checked) {
      inputEl.className = 'w-28 sm:w-36 px-3 py-2 text-right text-xs sm:text-sm font-bold rounded-xl border outline-none focus:ring-2 transition border-emerald-300 bg-emerald-50/25 text-slate-900 focus:border-emerald-500 focus:ring-emerald-500';
      if (row.limit <= 0) {
        inputEl.focus();
      }
    } else {
      inputEl.className = 'w-28 sm:w-36 px-3 py-2 text-right text-xs sm:text-sm font-bold rounded-xl border outline-none focus:ring-2 transition border-slate-200 bg-slate-50/80 text-slate-500 focus:border-emerald-400 focus:ring-emerald-400';
    }
  }
  if (titleEl) {
    titleEl.className = `text-xs sm:text-sm font-bold ${row.checked ? 'text-slate-900' : 'text-slate-600'} truncate`;
  }

  updateBudgetsModalKPIs();
};

window.onBudgetCategoryLimitInput = function(idx, rawValue) {
  const row = budgetCategoryDraft[idx];
  if (!row) return;

  const parsed = parseDecimalBR(rawValue);
  row.limit = (!isNaN(parsed) && parsed > 0) ? Math.round(parsed * 100) / 100 : 0;

  // Ao digitar um valor positivo, marca automaticamente a categoria como ativa
  if (row.limit > 0 && !row.checked) {
    row.checked = true;
    const checkEl = document.getElementById(`budget-cat-check-${idx}`);
    const inputEl = document.getElementById(`budget-cat-input-${idx}`);
    const titleEl = document.getElementById(`budget-cat-title-${idx}`);
    if (checkEl) checkEl.checked = true;
    if (inputEl) {
      inputEl.className = 'w-28 sm:w-36 px-3 py-2 text-right text-xs sm:text-sm font-bold rounded-xl border outline-none focus:ring-2 transition border-emerald-300 bg-emerald-50/25 text-slate-900 focus:border-emerald-500 focus:ring-emerald-500';
    }
    if (titleEl) titleEl.className = 'text-xs sm:text-sm font-bold text-slate-900 truncate';
  }

  updateBudgetsModalKPIs();
};

window.onBudgetCategoryLimitBlur = function(idx) {
  const row = budgetCategoryDraft[idx];
  if (!row) return;
  const inputEl = document.getElementById(`budget-cat-input-${idx}`);
  if (inputEl) {
    inputEl.value = row.limit > 0 ? row.limit.toFixed(2).replace('.', ',') : '';
  }
};

window.onBudgetIncludeCardsToggle = function() {
  const includeCards = !!document.getElementById('budget-cfg-include-cards')?.checked;
  const spendMap = getBudgetModalMonthSpendByCategory(includeCards);
  budgetCategoryDraft.forEach((row, idx) => {
    const spent = spendMap[row.catName.trim().toLowerCase()] || 0;
    const spentEl = document.getElementById(`budget-cat-spent-${idx}`);
    if (spentEl) {
      spentEl.textContent = `Gasto no mês: ${formatBRL(spent)}`;
    }
  });
};

function updateBudgetsModalKPIs() {
  const sumEl = document.getElementById('budget-kpi-sum-limits');
  const countEl = document.getElementById('budget-kpi-active-count');
  const pctEl = document.getElementById('budget-kpi-income-pct');

  const activeRows = budgetCategoryDraft.filter((r) => r.checked && r.limit > 0);
  const totalSum = Math.round(activeRows.reduce((acc, r) => acc + r.limit, 0) * 100) / 100;
  const totalCats = budgetCategoryDraft.length;

  if (sumEl) sumEl.textContent = formatBRL(totalSum);
  if (countEl) countEl.textContent = `${activeRows.length} de ${totalCats}`;

  if (pctEl) {
    const cum = getCumulativeFinancialState(currentMonth);
    const baseIncome = (cum && cum.receitaEfetiva > 0) ? cum.receitaEfetiva : (cum?.receitaPropria || 0);
    if (baseIncome > 0) {
      const pct = (totalSum / baseIncome) * 100;
      pctEl.textContent = `${pct.toFixed(1)}%`;
      if (pct > 100) {
        pctEl.className = 'text-base sm:text-lg font-extrabold font-display text-rose-600 mt-1';
      } else if (pct >= 85) {
        pctEl.className = 'text-base sm:text-lg font-extrabold font-display text-amber-600 mt-1';
      } else {
        pctEl.className = 'text-base sm:text-lg font-extrabold font-display text-slate-900 mt-1';
      }
    } else {
      pctEl.textContent = '0.0%';
      pctEl.className = 'text-base sm:text-lg font-extrabold font-display text-slate-500 mt-1';
    }
  }
}

window.suggestBudgetsFromCurrentMonth = function() {
  const includeCards = !!document.getElementById('budget-cfg-include-cards')?.checked;
  const spendMap = getBudgetModalMonthSpendByCategory(includeCards);

  let suggestedCount = 0;
  budgetCategoryDraft.forEach((row) => {
    const spent = spendMap[row.catName.trim().toLowerCase()] || 0;
    if (spent > 0) {
      // Sugere teto arredondado com pequena margem de respiro (~10%)
      const withMargin = spent * 1.1;
      let rounded = 0;
      if (withMargin <= 100) {
        rounded = Math.ceil(withMargin / 10) * 10;
      } else if (withMargin <= 500) {
        rounded = Math.ceil(withMargin / 25) * 25;
      } else {
        rounded = Math.ceil(withMargin / 50) * 50;
      }
      row.checked = true;
      row.limit = rounded;
      suggestedCount++;
    }
  });

  if (suggestedCount === 0) {
    showToast('Nenhum gasto encontrado neste mês para sugerir limites.', 'warning');
    return;
  }

  renderBudgetsCategoryRows();
  updateBudgetsModalKPIs();
  showToast(`Limites sugeridos para ${suggestedCount} categoria(s) com base nos gastos do mês!`, 'success');
};

window.clearAllBudgetDraftLimits = function() {
  budgetCategoryDraft.forEach((row) => {
    row.checked = false;
    row.limit = 0;
  });
  renderBudgetsCategoryRows();
  updateBudgetsModalKPIs();
  showToast('Todos os limites foram limpos no rascunho. Clique em Salvar Configurações para confirmar.', 'info');
};

window.resetDefaultBudgets = function() {
  if (!confirm('Deseja restaurar os tetos padrão (Pets, Mercado, Delivery e Lazer) e as regras padrão?')) {
    return;
  }
  const defaultItems = buildDefaultBudgetItems(DEFAULT_DATABASE.budgets);
  budgetCategoryDraft = buildBudgetCategoryDraftFromItems(defaultItems);
  syncBudgetAlertSliderUI(DEFAULT_BUDGET_SETTINGS.alertThresholdPct);

  const includeCardsEl = document.getElementById('budget-cfg-include-cards');
  const alertsBellEl = document.getElementById('budget-cfg-alerts-bell');
  if (includeCardsEl) includeCardsEl.checked = DEFAULT_BUDGET_SETTINGS.includeActiveCards;
  if (alertsBellEl) alertsBellEl.checked = DEFAULT_BUDGET_SETTINGS.enableAlertsAndBell;

  renderBudgetsCategoryRows();
  updateBudgetsModalKPIs();
  showToast('Configurações padrão carregadas! Clique em Salvar Configurações para confirmar.', 'info');
};

function handleSaveBudgets(e) {
  if (e && e.preventDefault) e.preventDefault();

  const prevSettings = getBudgetSettings();
  const alertPct = Math.min(95, Math.max(50, parseInt(document.getElementById('budget-cfg-alert-slider')?.value || '80', 10) || 80));
  const includeActiveCards = !!document.getElementById('budget-cfg-include-cards')?.checked;
  const enableAlertsAndBell = !!document.getElementById('budget-cfg-alerts-bell')?.checked;

  dbState.budgetSettings = {
    alertThresholdPct: alertPct,
    countMode: prevSettings.countMode === 'paid' ? 'paid' : 'all',
    showSummaryBar: prevSettings.showSummaryBar !== false,
    includeActiveCards,
    enableAlertsAndBell
  };

  // Salva cada categoria que estiver marcada ou que possua valor preenchido (preservando o valor mesmo se desmarcada)
  const newItems = [];
  budgetCategoryDraft.forEach((row) => {
    const limit = Math.round((parseFloat(row.limit) || 0) * 100) / 100;
    const isActive = !!row.checked && limit > 0;
    if (!isActive && limit <= 0) return;

    const slug = (row.catId || row.catName)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '_');

    newItems.push({
      id: row.existingItemId || `budget_cat_${slug}`,
      name: row.catName,
      icon: row.icon || '🎯',
      color: row.color || '#10b981',
      limit,
      categories: [row.catName],
      legacyRole: row.role || null,
      active: isActive,
      alertPct: null
    });
  });

  dbState.budgetItems = newItems;
  syncLegacyBudgetsFromItems();

  saveDatabase(currentUser);
  closeBudgetsModal();
  showToast('Configurações dos tetos de gasto salvas!', 'success');
}


// ============================================================
// 13. EXPORTAÇÃO EXCEL (.XLSX COM 3 ABAS)
// ============================================================

function exportToExcel() {
  if (typeof XLSX === 'undefined') {
    showToast('Biblioteca SheetJS ainda carregando...', 'warning');
    return;
  }

  try {
    const wb = XLSX.utils.book_new();

    // ---------------------------------------------------------
    // ABA 1: Lancamentos
    // ---------------------------------------------------------
    const cardMap = {};
    (dbState.cards || []).forEach((c) => { cardMap[c.id] = c.nome; });

    const rawLancamentos = dbState.transactions.map((tx) => ({
      'ID': tx.id,
      'Data Vencimento': getTransactionDueDate(tx),
      'Mês Referência': tx.mes,
      'Descrição': tx.descricao,
      'Tipo': tx.tipo.toUpperCase(),
      'Modo Terceiros': tx.tipo === 'terceiros' ? (tx.terceiroModo || 'neutro') : '',
      'Categoria': tx.categoria,
      'Forma de Pagamento': formatPaymentMethodName(tx.formaPagamento, cardMap),
      'Responsável': tx.responsavel || 'Casa',
      'Lançado Por': tx.lancadoPor || 'Casal',
      'Valor (R$)': parseFloat(tx.valor),
      'Parcela / Recorrência': tx.recorrente
        ? `Recorrente${tx.recorrenciaAte ? ` (até ${tx.recorrenciaAte})` : ''}`
        : (tx.parcelasTotal > 1 ? `${tx.parcelaAtual}/${tx.parcelasTotal}` : 'À vista')
    }));

    const wsLancamentos = XLSX.utils.json_to_sheet(rawLancamentos);
    XLSX.utils.book_append_sheet(wb, wsLancamentos, 'Lancamentos');

    // ---------------------------------------------------------
    // ABA 2: Resumo_Mensal
    // ---------------------------------------------------------
    const rawResumo = MONTHS_LIST.map((m) => {
      const cum = getCumulativeFinancialState(m.id);
      const txs = cum.monthTxs;

      const reservaEmergencia = txs
        .filter((t) => t.tipo === 'despesa' && isEmergencyCategory(t.categoria))
        .reduce((acc, t) => acc + parseFloat(t.valor), 0);

      const gatos = txs
        .filter((t) => t.tipo === 'despesa' && (t.categoria.includes('Pets') || t.categoria.includes('Gatos')))
        .reduce((acc, t) => acc + parseFloat(t.valor), 0);

      const mercado = txs
        .filter((t) => t.tipo === 'despesa' && t.categoria.includes('Mercado'))
        .reduce((acc, t) => acc + parseFloat(t.valor), 0);

      return {
        'Mês': m.label,
        'Reserva de Emergência (R$)': reservaEmergencia,
        'Receita Própria (R$)': cum.receitaPropria,
        'Usado da Reserva na Receita (R$)': cum.usadoDaReserva,
        'Receita Efetiva (R$)': cum.receitaEfetiva,
        'Contas Fixas e Var (R$)': cum.contasFixasVariaveis,
        'Cartões Ativos (R$)': cum.cartoesAtivosMes,
        'Abatido Cartões Terceiros (R$)': cum.terceirosAbateCartao,
        'Saldo Livre do Mês (R$)': cum.saldoMesFinal,
        'Saldo Acumulado Final (R$)': cum.saldoAcumuladoFinal,
        'Gastos Gatos (R$)': gatos,
        'Gastos Mercado (R$)': mercado
      };
    });

    const wsResumo = XLSX.utils.json_to_sheet(rawResumo);
    XLSX.utils.book_append_sheet(wb, wsResumo, 'Resumo_Mensal');

    // ---------------------------------------------------------
    // ABA 3: Cartoes_e_Dividas
    // ---------------------------------------------------------
    const rawCartoes = (dbState.cards || []).map((c) => ({
      'Nome do Cartão': c.nome,
      'Titular': c.titular,
      'Status': c.status === 'ativo' ? 'Ativo no Fluxo' : 'Pausado no Cofre',
      'Dia Fechamento': c.diaFechamento || '',
      'Dia Vencimento': c.diaVencimento || '',
      'Limite (R$)': c.limite || 0,
      'Saldo Dívida Congelada (R$)': c.saldoReferencia || 0,
      'Observação': c.obs || ''
    }));

    const wsCartoes = XLSX.utils.json_to_sheet(rawCartoes);
    XLSX.utils.book_append_sheet(wb, wsCartoes, 'Cartoes_e_Dividas');

    // ---------------------------------------------------------
    // ABA 4: Reservas_e_Metas
    // ---------------------------------------------------------
    const reservesOverview = getAllReservesOverview(currentMonth);
    const rawReservas = reservesOverview.reserves.map((item) => ({
      'Nome da Reserva': item.reserve.name,
      'Principal': item.reserve.isPrimary ? 'Sim' : 'Não',
      'Guardado (R$)': item.totalSaved,
      'Meta / Valor Esperado (R$)': item.goalAmount,
      'Progresso (%)': item.progressPercent,
      'Falta p/ Meta (R$)': item.deadline.remainingAmount,
      'Data Alvo': item.deadline.hasTargetDate ? item.deadline.targetDateBr : 'Sem data',
      'Status Prazo': item.deadline.timeLeftLabel,
      'Aporte Necessário/Mês (R$)': item.deadline.hasTargetDate ? item.deadline.requiredMonthly : item.suggested,
      'Sugerido Mensal (R$)': item.suggested,
      'Onde Está Guardado': item.reserve.yieldLabel
    }));
    const wsReservas = XLSX.utils.json_to_sheet(rawReservas);
    XLSX.utils.book_append_sheet(wb, wsReservas, 'Reservas_e_Metas');

    // Baixa o arquivo Excel
    const fileName = `Financas_Casal_Gatos_${currentMonth}.xlsx`;
    XLSX.writeFile(wb, fileName);
    showToast('Planilha Excel baixada com sucesso!', 'success');

  } catch (err) {
    console.error('Erro ao gerar Excel:', err);
    showToast('Erro ao exportar planilha Excel.', 'error');
  }
}


// ============================================================
// 14. BACKUP & RESTAURAÇÃO (.JSON) & ALTERAÇÃO DE PIN
// ============================================================

function exportBackupJSON() {
  const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(dbState, null, 2));
  const dlAnchor = document.createElement('a');
  dlAnchor.setAttribute('href', dataStr);
  dlAnchor.setAttribute('download', `backup_financas_casal_${currentMonth}.json`);
  dlAnchor.click();
  showToast('Arquivo de backup exportado!', 'success');
}

function importBackupJSON(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const imported = JSON.parse(e.target.result);
      if (imported && imported.cards && imported.transactions) {
        dbState = imported;
        ensureEmergencyFundSetup();
        ensureCategoriesSetup();
        ensureBudgetsSetup();
        ensureDashboardConfigSetup();
        ensureMonthsSetup();
        normalizeCardLinksInDatabase();
        saveDatabase(currentUser);
        showToast('Backup importado e sincronizado com sucesso!', 'success');
      } else {
        showToast('Estrutura de arquivo JSON inválida!', 'error');
      }
    } catch (err) {
      showToast('Falha ao processar arquivo JSON.', 'error');
    }
  };
  reader.readAsText(file);
}

function handleUpdatePin(e) {
  e.preventDefault();

  const currentEntered = document.getElementById('pin-current').value;
  const newPin = document.getElementById('pin-new').value;

  if (currentEntered !== (dbState.pin || '2026')) {
    showToast('PIN atual incorreto!', 'error');
    return;
  }

  if (!newPin || newPin.length !== 4 || isNaN(newPin)) {
    showToast('O novo PIN deve conter exatamente 4 números.', 'warning');
    return;
  }

  dbState.pin = newPin;
  saveDatabase(currentUser);
  document.getElementById('pin-current').value = '';
  document.getElementById('pin-new').value = '';
  showToast('PIN compartilhado alterado com sucesso!', 'success');
}

function resetToFactoryData() {
  if (confirm('Atenção: Deseja restaurar os dados de demonstração originais? Isso substituirá as alterações atuais.')) {
    dbState = JSON.parse(JSON.stringify(DEFAULT_DATABASE));
    ensureEmergencyFundSetup();
    ensureCategoriesSetup();
    ensureBudgetsSetup();
    ensureDashboardConfigSetup();
    ensureMonthsSetup();
    saveDatabase(currentUser);
    showToast('Dados restaurados para o padrão!', 'info');
  }
}


// ============================================================
// 15. CONFIGURAÇÃO DO FIREBASE (MODAL / PAINEL)
// ============================================================

function openFirebaseSettingsModal() {
  switchTab('settings');
  const section = document.getElementById('firebase-json-input');
  if (section) section.scrollIntoView({ behavior: 'smooth' });
}

function parseFirebaseConfigString(raw) {
  let cleaned = raw.trim();
  if (cleaned.startsWith('const ') || cleaned.startsWith('var ') || cleaned.startsWith('let ')) {
    cleaned = cleaned.replace(/^(const|var|let)\s+[a-zA-Z0-9_$]+\s*=\s*/, '');
  }
  cleaned = cleaned.replace(/;\s*$/, '').trim();
  try {
    return JSON.parse(cleaned);
  } catch (e) {
    try {
      const fn = new Function('return (' + cleaned + ');');
      return fn();
    } catch (e2) {
      throw new Error('Formato inválido');
    }
  }
}

function saveFirebaseConfig() {
  const jsonRaw = document.getElementById('firebase-json-input')?.value.trim();
  if (!jsonRaw) {
    showToast('Cole a configuração do Firebase.', 'warning');
    return;
  }

  try {
    const parsed = parseFirebaseConfigString(jsonRaw);
    if (!parsed || !parsed.projectId || !parsed.apiKey) {
      showToast('Configuração inválida: certifique-se de incluir apiKey e projectId.', 'error');
      return;
    }

    localStorage.setItem(FIREBASE_CONFIG_KEY, JSON.stringify(parsed, null, 2));
    initFirebaseIntegration();
    showToast('Configuração salva! Sincronizando com o Firebase...', 'success');
  } catch (err) {
    showToast('Formato inválido! Verifique a formatação do texto.', 'error');
  }
}

async function testFirebaseConnection() {
  if (!firestoreDb) {
    showToast('Firebase ainda não configurado ou desconectado.', 'warning');
    return;
  }

  try {
    updateSyncBadgeUI('syncing', 'Testando...');
    const docRef = firestoreDb.collection('financas_casal').doc('workspace_victor_rafaela');
    await docRef.get();
    updateSyncBadgeUI('online', 'Sincronizado');
    showToast('Conexão com o Firebase Firestore testada com sucesso!', 'success');
  } catch (err) {
    console.error('Erro no teste do Firebase:', err);
    updateSyncBadgeUI('offline', 'Falha no Teste');
    showToast('Falha ao conectar com o Firebase. Verifique regras do Firestore.', 'error');
  }
}


// ============================================================
// 16. REGISTRO DO SERVICE WORKER (PWA) & UTILITÁRIOS
// ============================================================

function registerPWA() {
  if ('serviceWorker' in navigator) {
    let refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    });

    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })
        .then((reg) => {
          console.log('[PWA] Service Worker registrado:', reg.scope);
          reg.update().catch(() => {});
        })
        .catch((err) => console.warn('[PWA] Falha ao registrar Service Worker:', err));
    });
  }
}

function formatBRL(val) {
  const num = parseFloat(val) || 0;
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(num);
}

function formatDateBr(dateStr) {
  if (!dateStr) return '';
  const parts = dateStr.split('-');
  if (parts.length === 3) {
    return `${parts[2]}/${parts[1]}`;
  }
  return dateStr;
}

function escapeHTML(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  const bgColors = {
    success: 'bg-emerald-600 text-white',
    warning: 'bg-amber-500 text-white',
    error: 'bg-rose-600 text-white',
    info: 'bg-slate-900 text-white'
  };

  const icons = {
    success: 'fa-circle-check',
    warning: 'fa-triangle-exclamation',
    error: 'fa-circle-xmark',
    info: 'fa-circle-info'
  };

  toast.className = `toast-item px-4 py-3 rounded-2xl text-xs font-semibold flex items-center gap-2.5 ${bgColors[type] || bgColors.info} animate-slide-up`;
  toast.innerHTML = `
    <i class="fa-solid ${icons[type] || icons.info} text-sm"></i>
    <span>${escapeHTML(message)}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}


// ============================================================
// 17. ASSISTENTE FINANCEIRO IA (MIA & GOOGLE GEMINI 2.5 FLASH)
// ============================================================

const GEMINI_API_KEY_STORAGE = 'financas_gemini_api_key';
let isAIChatDrawerOpen = false;
let aiChatConversationHistory = [];

/**
 * Inicializa os controles e estado da IA Gemini
 */
function initGeminiAssistant() {
  const savedKey = getGeminiApiKey();
  const settingsInput = document.getElementById('gemini-api-key-settings-input');
  const modalInput = document.getElementById('modal-gemini-input');

  if (settingsInput && savedKey) settingsInput.value = savedKey;
  if (modalInput && savedKey) modalInput.value = savedKey;

  updateGeminiKeyUI();
}

/**
 * Recupera a chave salva
 */
function getGeminiApiKey() {
  return (localStorage.getItem(GEMINI_API_KEY_STORAGE) || '').trim();
}

/**
 * Salva a chave de API e atualiza toda a interface
 */
function saveGeminiApiKey(key) {
  const trimmed = (key || '').trim();
  if (trimmed) {
    localStorage.setItem(GEMINI_API_KEY_STORAGE, trimmed);
    showToast('Chave do Google Gemini salva com sucesso!', 'success');
  } else {
    localStorage.removeItem(GEMINI_API_KEY_STORAGE);
    showToast('Chave do Gemini removida. Modo Offline ativado.', 'info');
  }

  const settingsInput = document.getElementById('gemini-api-key-settings-input');
  const modalInput = document.getElementById('modal-gemini-input');
  if (settingsInput) settingsInput.value = trimmed;
  if (modalInput) modalInput.value = trimmed;

  updateGeminiKeyUI();
}

function saveGeminiApiKeyFromModal() {
  const input = document.getElementById('modal-gemini-input');
  const val = input ? input.value : '';
  saveGeminiApiKey(val);
  closeGeminiKeyModal();
}

function saveGeminiApiKeyFromSettings() {
  const input = document.getElementById('gemini-api-key-settings-input');
  const val = input ? input.value : '';
  saveGeminiApiKey(val);
}

function clearGeminiApiKey() {
  saveGeminiApiKey('');
  closeGeminiKeyModal();
}

function openGeminiKeyModal() {
  const modal = document.getElementById('modal-gemini-key');
  const input = document.getElementById('modal-gemini-input');
  if (input) input.value = getGeminiApiKey();
  if (modal) modal.classList.remove('hidden');
}

function closeGeminiKeyModal() {
  const modal = document.getElementById('modal-gemini-key');
  if (modal) modal.classList.add('hidden');
}

function toggleGeminiKeyVisibility() {
  const input = document.getElementById('modal-gemini-input');
  const icon = document.getElementById('gemini-eye-icon');
  if (!input) return;

  if (input.type === 'password') {
    input.type = 'text';
    if (icon) {
      icon.classList.remove('fa-eye');
      icon.classList.add('fa-eye-slash');
    }
  } else {
    input.type = 'password';
    if (icon) {
      icon.classList.remove('fa-eye-slash');
      icon.classList.add('fa-eye');
    }
  }
}

/**
 * Atualiza selos e badges visuais do Gemini
 */
function updateGeminiKeyUI() {
  const key = getGeminiApiKey();
  const statusPill = document.getElementById('gemini-status-pill');
  const statusChat = document.getElementById('ai-key-status-text');

  if (key) {
    if (statusPill) {
      statusPill.className = 'text-xs font-semibold px-2.5 py-1 rounded-full self-start sm:self-auto bg-emerald-100 text-emerald-800 flex items-center gap-1.5';
      statusPill.innerHTML = '<span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Gemini 2.5 Ativo';
    }
    if (statusChat) {
      statusChat.innerHTML = '<span class="text-emerald-600 font-bold">● Gemini 2.5 Flash Ativo</span> • Configurar';
    }
  } else {
    if (statusPill) {
      statusPill.className = 'text-xs font-semibold px-2.5 py-1 rounded-full self-start sm:self-auto bg-slate-100 text-slate-600 flex items-center gap-1.5';
      statusPill.innerHTML = '<span class="w-2 h-2 rounded-full bg-slate-400"></span> Modo Offline (Sem chave)';
    }
    if (statusChat) {
      statusChat.innerHTML = '<span class="text-indigo-600 underline">Inserir Chave Gratuita</span>';
    }
  }
}

/**
 * Abre ou fecha a gaveta do Chat IA
 */
function toggleAIChatModal(forceState) {
  const drawer = document.getElementById('ai-chat-window');
  if (!drawer) return;

  if (typeof forceState === 'boolean') {
    isAIChatDrawerOpen = forceState;
  } else {
    isAIChatDrawerOpen = !isAIChatDrawerOpen;
  }

  if (isAIChatDrawerOpen) {
    drawer.classList.remove('scale-95', 'opacity-0', 'pointer-events-none');
    drawer.classList.add('scale-100', 'opacity-100', 'pointer-events-auto');
    refreshAIChatContext();
    setTimeout(() => {
      document.getElementById('ai-chat-input')?.focus();
      scrollAIChatToBottom();
    }, 150);
  } else {
    drawer.classList.add('scale-95', 'opacity-0', 'pointer-events-none');
    drawer.classList.remove('scale-100', 'opacity-100', 'pointer-events-auto');
  }
}

/**
 * Limpa o histórico visual e em memória
 */
function clearAIChatHistory() {
  aiChatConversationHistory = [];
  const container = document.getElementById('ai-chat-messages');
  if (!container) return;

  container.innerHTML = `
    <div class="flex gap-2.5 items-start">
      <div class="w-7 h-7 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white shrink-0 mt-0.5 shadow-sm text-[11px]">
        <i class="fa-solid fa-cat"></i>
      </div>
      <div class="bg-white border border-indigo-100/80 p-3.5 rounded-2xl rounded-tl-sm text-slate-700 shadow-2xs max-w-[85%] space-y-1.5 leading-relaxed">
        <p class="font-bold text-indigo-950">Miau! Conversa renovada! 🐾</p>
        <p>Pronta para novas análises das finanças de Victor & Rafaela. Escolha uma das sugestões acima, envie seu extrato ou mande sua pergunta!</p>
        <div class="pt-1.5 flex flex-wrap gap-1.5">
          <button type="button" onclick="triggerMiaStatementUpload()" class="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white active:scale-95 rounded-xl text-[11px] font-bold shadow-xs transition cursor-pointer">
            <i class="fa-solid fa-file-arrow-up text-[10px]"></i>
            <span>Enviar arquivo do extrato</span>
          </button>
          <button type="button" onclick="openBankAuditModal()" class="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 active:scale-95 rounded-xl text-[11px] font-semibold transition cursor-pointer">
            <span>🏦 Colar / Opções</span>
          </button>
        </div>
      </div>
    </div>
  `;
  showToast('Conversa com Mia reiniciada.', 'info');
}

/**
 * Coleta os dados financeiros em tempo real do mês selecionado
 */
function getLiveFinancialContext() {
  if (!dbState) {
    return {
      monthLabel: currentMonth,
      receitaLiquidaReal: 0,
      contasFixasVariaveis: 0,
      cartoesAtivosMes: 0,
      saldoLivre: 0,
      totalCofre: 0,
      gastosGatos: 0,
      topCategorias: [],
      cartoesAtivosNomes: [],
      cartoesPausadosNomes: [],
      totalLancamentos: 0
    };
  }

  const monthObj = MONTHS_LIST.find((m) => m.id === currentMonth);
  const monthLabel = monthObj ? monthObj.label : currentMonth;
  const cum = getCumulativeFinancialState(currentMonth);
  const monthTxs = cum.monthTxs;

  // Cartões
  const activeCards = dbState.cards.filter((c) => c.status === 'ativo');
  const pausedCards = dbState.cards.filter((c) => c.status === 'pausado');

  // KPIs (usando fonte única de cálculo com Terceiros + Saldo Livre Acumulativo)
  const receitaLiquidaReal = cum.receitaEfetiva;
  const contasFixasVariaveis = cum.contasFixasVariaveis;
  const cartoesAtivosMes = cum.cartoesAtivosMes;
  const saldoLivre = cum.saldoMesFinal;

  const totalCofre = pausedCards.reduce(
    (acc, c) => acc + (parseFloat(c.saldoReferencia) || 0),
    0
  );

  // Gastos com Gatos
  const gastosGatos = monthTxs
    .filter(
      (tx) =>
        tx.tipo === 'despesa' &&
        (tx.categoria.includes('Pets') ||
          tx.categoria.includes('Gatos') ||
          tx.responsavel === 'Gatos')
    )
    .reduce((acc, tx) => acc + (parseFloat(tx.valor) || 0), 0);

  // Top categorias
  const catTotals = {};
  monthTxs
    .filter((tx) => tx.tipo === 'despesa')
    .forEach((tx) => {
      catTotals[tx.categoria] = (catTotals[tx.categoria] || 0) + (parseFloat(tx.valor) || 0);
    });

  const topCategorias = Object.entries(catTotals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([cat, val]) => `${cat} (${formatBRL(val)})`);

  const emg = getEmergencyFundSummary(currentMonth);
  const reservesOverview = emg.overview || getAllReservesOverview(currentMonth);

  return {
    monthLabel,
    receitaLiquidaReal,
    contasFixasVariaveis,
    cartoesAtivosMes,
    saldoLivre,
    totalCofre,
    reservaEmergenciaTotal: reservesOverview.totalSavedAll,
    reservaEmergenciaMeta: reservesOverview.totalGoalAll,
    reservasDetalhes: reservesOverview.reserves.map((s) => `${s.reserve.name}: ${formatBRL(s.totalSaved)}/${formatBRL(s.goalAmount)}${s.deadline.hasTargetDate ? ` (meta até ${s.deadline.targetDateBr})` : ''}`),
    gastosGatos,
    topCategorias,
    cartoesAtivosNomes: activeCards.map((c) => `${c.nome} (${c.titular})`),
    cartoesPausadosNomes: pausedCards.map(
      (c) => `${c.nome}: ${formatBRL(c.saldoReferencia)}`
    ),
    totalLancamentos: monthTxs.length
  };
}

/**
 * Atualiza o indicador do cabeçalho do chat com o saldo livre atual
 */
function refreshAIChatContext() {
  const ctx = getLiveFinancialContext();
  const monthEl = document.getElementById('ai-context-month');
  const summaryEl = document.getElementById('ai-context-summary');

  if (monthEl) monthEl.textContent = ctx.monthLabel;
  if (summaryEl) {
    const saldoTxt = formatBRL(ctx.saldoLivre);
    const cofreTxt = formatBRL(ctx.totalCofre);
    summaryEl.textContent = `Saldo Livre: ${saldoTxt} • Cofre: ${cofreTxt}`;
  }
}

/**
 * Envia uma sugestão rápida pré-fabricada
 */
function handleQuickPrompt(text) {
  toggleAIChatModal(true);
  const input = document.getElementById('ai-chat-input');
  if (input) input.value = text;
  sendAIChatMessage(text);
}

/**
 * Manipula a submissão do formulário de chat
 */
function handleAIChatSubmit(e) {
  e.preventDefault();
  const input = document.getElementById('ai-chat-input');
  if (!input) return;
  const text = input.value.trim();
  if (!text) return;
  sendAIChatMessage(text);
}

/**
 * Ações interativas disparadas diretamente de dentro do chat da Mia
 */
window.executeMiaAction = function(action, data) {
  try {
    if (action === 'openModal') {
      openTransactionModal();
    } else if (action === 'openExtrato') {
      switchTab('transactions');
      const sec = document.getElementById('tab-transactions');
      if (sec) sec.scrollIntoView({ behavior: 'smooth' });
    } else if (action === 'openPayments') {
      switchTab('payments');
      const sec = document.getElementById('tab-payments');
      if (sec) sec.scrollIntoView({ behavior: 'smooth' });
    } else if (action === 'openCards') {
      switchTab('cards');
      const sec = document.getElementById('tab-cards');
      if (sec) sec.scrollIntoView({ behavior: 'smooth' });
    } else if (action === 'openSettings') {
      switchTab('settings');
    } else if (action === 'openBankAudit') {
      openBankAuditModal();
    } else if (action === 'uploadStatement') {
      triggerMiaStatementUpload();
    } else if (action === 'openGeminiKey') {
      openGeminiKeyModal();
    } else if (action === 'prefillModal') {
      if (data) {
        const decoded = JSON.parse(decodeURIComponent(data));
        openTransactionModal(decoded.tipo || null, null, decoded);
      } else {
        openTransactionModal();
      }
    }
  } catch (err) {
    console.warn('[Mia Action] Erro ao executar ação:', err);
    openTransactionModal();
  }
};

/**
 * Interpretador de comandos em linguagem natural para lançamentos rápidos
 */
function parseTransactionCommand(text) {
  if (!text) return null;
  const t = text.trim().toLowerCase();

  // Precisa conter uma intenção explícita de lançamento ou registro financeiro
  const hasIntent = /\b(lançar|lancar|adicionar|cadastrar|registrar|guardar|novo lançamento|novo lancamento|nova despesa|nova receita|gastei|comprei|paguei)\b/i.test(t);
  if (!hasIntent) return null;

  // Extrai valor numérico (ex: R$ 50,00, 50, 120.50, R$50)
  const valMatch = t.match(/(?:r\$\s*|de\s+)?(\d+(?:[.,]\d{1,2})?)/i);
  if (!valMatch) return null;

  const rawVal = valMatch[1].replace(',', '.');
  const valor = parseFloat(rawVal);
  if (isNaN(valor) || valor <= 0) return null;

  // Detecta tipo
  let tipo = 'despesa';
  if (/\b(receita|salário|salario|renda|ganho|recebi|pix recebido)\b/i.test(t)) {
    tipo = 'receita';
  } else if (/\b(terceiro|terceiros|empréstimo|emprestimo)\b/i.test(t)) {
    tipo = 'terceiros';
  }

  // Detecta categoria
  let categoria = 'Outros';
  if (/\b(reserva|emergência|emergencia|caixinha)\b/i.test(t)) {
    categoria = EMERGENCY_CATEGORY;
  } else if (/\b(mercado|supermercado|compras|feira|atacado|açougue|acougue)\b/i.test(t)) {
    categoria = 'Mercado';
  } else if (/\b(ração|racao|pet|gato|gatos|areia|veterinário|veterinario|vet|whiskas|golden|premier)\b/i.test(t)) {
    categoria = 'Pets / Gatos';
  } else if (/\b(delivery|ifood|lanche|pizza|hambúrguer|hamburguer|restaurante|comida|mcdonalds|burger)\b/i.test(t)) {
    categoria = 'Delivery';
  } else if (/\b(lazer|cinema|show|jogo|game|steam|spotify|netflix|passeio|viagem)\b/i.test(t)) {
    categoria = 'Lazer';
  } else if (/\b(aluguel|condomínio|condominio|casa|moradia)\b/i.test(t)) {
    categoria = 'Moradia';
  } else if (/\b(luz|água|agua|energia|enel|sabesp|internet|claro|vivo|celular|gás|gas|mei)\b/i.test(t)) {
    categoria = 'Contas de Consumo';
  } else if (/\b(farmácia|farmacia|remédio|remedio|saúde|saude|médico|dentista)\b/i.test(t)) {
    categoria = 'Saúde';
  } else if (/\b(transporte|uber|99|gasolina|combustível|estacionamento|pedágio)\b/i.test(t)) {
    categoria = 'Transporte';
  } else if (tipo === 'receita') {
    categoria = currentUser === 'Victor' ? 'Salário Victor' : 'Salário Rafaela';
  }

  // Detecta responsável
  let responsavel = 'Casa';
  if (/\b(rafa|rafaela)\b/i.test(t)) {
    responsavel = 'Rafaela';
  } else if (/\b(victor|vitinho|vítor)\b/i.test(t)) {
    responsavel = 'Victor';
  } else if (/\b(gato|gatos|pets|bichanos)\b/i.test(t) || categoria === 'Pets / Gatos') {
    responsavel = 'Gatos';
  }

  // Descrição amigável
  const cleanedDesc = text
    .replace(/(?:lançar|lancar|adicionar|cadastrar|registrar|novo lançamento|nova despesa|nova receita|gastei|comprei|paguei)\s*(?:uma\s+despesa|uma\s+receita|um\s+gasto)?/i, '')
    .replace(/(?:de\s+)?(?:r\$\s*)?\d+(?:[.,]\d{1,2})?/i, '')
    .replace(/\b(no|na|em|para|pro|pra|com)\b/gi, '')
    .replace(/\s+/g, ' ')
    .trim();

  let descricao = categoria;
  if (cleanedDesc.length >= 3) {
    descricao = cleanedDesc.charAt(0).toUpperCase() + cleanedDesc.slice(1);
  }

  return {
    tipo,
    valor,
    descricao,
    categoria,
    responsavel,
    formaPagamento: 'pix',
    mes: currentMonth
  };
}

/**
 * Processamento principal da mensagem do usuário e chamada da IA
 */
async function sendAIChatMessage(userText) {
  const input = document.getElementById('ai-chat-input');
  const sendBtn = document.getElementById('ai-chat-send-btn');
  const typingIndicator = document.getElementById('ai-chat-typing');

  try {
    if (input) input.value = '';
    if (sendBtn) sendBtn.disabled = true;

    // 1. Renderiza mensagem do usuário
    appendChatMessageToUI('user', userText);
    scrollAIChatToBottom();

    // 2. Exibe indicador digitando
    if (typingIndicator) typingIndicator.classList.remove('hidden');

    // 3. Monta contexto financeiro em tempo real
    const ctx = getLiveFinancialContext();

    // 3.5 Verifica se o usuário colou linhas de extrato bancário direto no chat
    if (typeof looksLikePastedBankStatement === 'function' && looksLikePastedBankStatement(userText)) {
      await new Promise((res) => setTimeout(res, 350));
      const summaryReply = runQuickBankAuditFromChatText(userText);
      if (typingIndicator) typingIndicator.classList.add('hidden');
      appendChatMessageToUI('model', summaryReply);
      return;
    }

    // 4. Verifica se é um comando direto de lançamento em linguagem natural
    const parsedCmd = parseTransactionCommand(userText);
    if (parsedCmd) {
      await new Promise((res) => setTimeout(res, 500));
      const payloadStr = encodeURIComponent(JSON.stringify(parsedCmd));
      const tipoTxt = parsedCmd.tipo === 'despesa' ? 'Despesa' : (parsedCmd.tipo === 'receita' ? 'Receita' : 'Terceiros');
      const cmdResponse = `
**Miau! Entendido perfeitamente!** 🐾 Preparei este lançamento para você:

* **Tipo:** ${tipoTxt}
* **Valor:** **${formatBRL(parsedCmd.valor)}**
* **Descrição:** ${escapeHTML(parsedCmd.descricao)}
* **Categoria:** ${parsedCmd.categoria}
* **Responsável:** ${parsedCmd.responsavel}
* **Mês:** ${ctx.monthLabel}

Clique no botão abaixo para abrir o formulário preenchido e salvar agora mesmo:

[action:prefillModal:${payloadStr}|✅ Confirmar e Salvar Lançamento] [action:openModal|✏️ Abrir em Branco]
      `.trim();

      if (typingIndicator) typingIndicator.classList.add('hidden');
      appendChatMessageToUI('model', cmdResponse);
      return;
    }

    const apiKey = getGeminiApiKey();
    let replyText = '';

    if (apiKey) {
      // Chamada real à API Google Gemini
      replyText = await callGeminiAPI(apiKey, userText, ctx);
    } else {
      // Simulação offline inteligente baseada nos números reais do casal
      await new Promise((res) => setTimeout(res, 600));
      replyText = generateSmartOfflineAdvice(userText, ctx, false);
    }

    if (typingIndicator) typingIndicator.classList.add('hidden');
    appendChatMessageToUI('model', replyText);
  } catch (err) {
    console.warn('[Gemini Assistant] Erro na requisição:', err);
    if (typingIndicator) typingIndicator.classList.add('hidden');

    // Fallback gracioso com dicas inteligentes locais mesmo se a API falhar
    try {
      const ctx = getLiveFinancialContext();
      const fallbackText = generateSmartOfflineAdvice(userText, ctx, true);
      appendChatMessageToUI('model', fallbackText);
    } catch (fallbackErr) {
      console.error('[Gemini Assistant] Erro no fallback:', fallbackErr);
    }
  } finally {
    if (sendBtn) sendBtn.disabled = false;
    scrollAIChatToBottom();
  }
}

/**
 * Chamada REST oficial à API Google Gemini
 */
async function callGeminiAPI(apiKey, userText, ctx) {
  const systemInstruction = `
Você é Mia, a consultora financeira pessoal e carinhosa do casal Victor & Rafaela, e também protetora do bem-estar dos seus 5 gatinhos.
Seu tom é empático, claro, inteligente, encorajador e direto ao ponto. Use termos amigáveis e analogias leves com felinos quando pertinente (sem exagerar).
O casal está no "Modo Estabilização Financeira", o que significa:
1. Os cartões pausados no "Cofre de Regularização Futura" (Nubank Cartão, Nubank Empréstimo, Inter Casa, etc.) estão CONGELADOS e não devem sufocar as contas do mês atual. Serão quitados em negociações futuras à vista com descontos agressivos.
2. O foco principal do mês é manter o Saldo Livre positivo, viver com as contas essenciais e formar uma reserva de segurança.
3. Os gastos dos 5 gatos (ração, areia, veterinário) são sagrados, mas devem ser otimizados (compras em atacado, sacos grandes).

CAPACIDADES NO APLICATIVO:
Você está integrada diretamente na interface do app "Finanças Casal & Gatos".
Quando o usuário perguntar se você consegue alterar registros, adicionar despesas ou mexer nas contas:
- Responda afirmativamente com entusiasmo: Sim!
- Explique que você entende comandos naturais no chat como "Lançar despesa de R$ 50 no Mercado", que você pode abrir o modal de lançamento já preenchido, e que eles também podem navegar para o Extrato para editar ou excluir registros existentes.
- Você pode e deve incluir botões de ação interativos quando o usuário quiser criar, conferir extrato bancário ou alterar registros, usando a sintaxe especial:
  [action:uploadStatement|📎 Enviar Arquivo do Extrato]
  [action:openBankAudit|🏦 Conferir Extrato Bancário]
  [action:openModal|➕ Novo Lançamento]
  [action:openExtrato|📋 Ir para Extrato]
  [action:openCards|💳 Ajustar Cartões]
- Você também sabe CONFERIR EXTRATOS BANCÁRIOS (CSV, OFX, Excel, TXT, PDF, Print ou texto colado) e cruzar com os lançamentos registrados no painel para apontar o que bate, divergências de valor, gastos que faltam lançar e contas pendentes que já foram pagas no banco.

DADOS FINANCEIROS EM TEMPO REAL DE VICTOR & RAFAELA:
- Mês de Referência: ${ctx.monthLabel}
- Receita Líquida Real: ${formatBRL(ctx.receitaLiquidaReal)}
- Contas Fixas + Variáveis (Moradia, Contas, etc): ${formatBRL(ctx.contasFixasVariaveis)}
- Faturas Cartões Ativos: ${formatBRL(ctx.cartoesAtivosMes)} (${ctx.cartoesAtivosNomes.join(', ') || 'Nenhum ativo'})
- Saldo Livre do Mês: ${formatBRL(ctx.saldoLivre)}
- Cofre de Dívidas Congeladas: ${formatBRL(ctx.totalCofre)} (${ctx.cartoesPausadosNomes.join(' | ')})
- Gastos com Pets / Gatos no Mês: ${formatBRL(ctx.gastosGatos)}
- Top Categorias de Despesas: ${ctx.topCategorias.join(', ') || 'Sem despesas cadastradas'}
${typeof bankAuditState !== 'undefined' && bankAuditState.lastSummaryText ? `\nÚLTIMA CONFERÊNCIA DE EXTRATO BANCÁRIO REALIZADA:\n${bankAuditState.lastSummaryText}\n` : ''}

DIRETRIZES DE RESPOSTA:
- Responda em português do Brasil.
- Use listas com bullet points e formatação em negrito para facilitar a leitura no smartphone.
- Forneça respostas diretas à pergunta feita pelo usuário. Se perguntar sobre alterar registros, responda sobre alterar registros!
- Seja sempre realista e acolhedora.
`;

  // Usa a API atual Interactions com modelos vigentes (gemini-3.8-flash e fallback gemini-3.5-flash-lite)
  const { text: generatedText } = await callGeminiInteractions({
    apiKey,
    input: `${systemInstruction}\n\nPergunta ou solicitação de Victor ou Rafaela: "${userText}"`,
    models: ['gemini-3.8-flash', 'gemini-3.5-flash-lite'],
    generationConfig: {
      max_output_tokens: 2048
    }
  });
  if (generatedText) return generatedText;
  throw new Error('Não foi possível obter resposta do Gemini.');
}

function extractTextFromGeminiResponse(data) {
  if (!data || typeof data !== 'object') return '';
  // Formato atual da Interactions API (steps)
  if (Array.isArray(data.steps)) {
    const modelChunks = [];
    data.steps.forEach((step) => {
      if (step && step.type === 'model_output' && Array.isArray(step.content)) {
        step.content.forEach((part) => {
          if (part && part.type === 'text' && typeof part.text === 'string') {
            modelChunks.push(part.text);
          }
        });
      }
    });
    if (modelChunks.length > 0) return modelChunks.join('');
  }
  // Fallback: formato legado Interactions (outputs)
  if (Array.isArray(data.outputs)) {
    for (let i = data.outputs.length - 1; i >= 0; i--) {
      if (data.outputs[i] && data.outputs[i].type === 'text' && typeof data.outputs[i].text === 'string') {
        return data.outputs[i].text;
      }
    }
  }
  // Fallback: formato clássico generateContent (candidates)
  const candText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  return typeof candText === 'string' ? candText : '';
}

async function callGeminiInteractions({
  apiKey,
  input,
  models = ['gemini-3.8-flash', 'gemini-3.5-flash-lite'],
  generationConfig = null,
  responseFormat = null
}) {
  const url = 'https://generativelanguage.googleapis.com/v1beta/interactions';
  const errors = [];

  for (const model of models) {
    try {
      const bodyPayload = { model, input };
      if (generationConfig) bodyPayload.generation_config = generationConfig;
      if (responseFormat) bodyPayload.response_format = responseFormat;

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey
        },
        body: JSON.stringify(bodyPayload)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData?.error?.message || `HTTP ${response.status}`);
      }

      const data = await response.json();
      const text = extractTextFromGeminiResponse(data);
      if (!text) {
        throw new Error(`Resposta vazia do modelo ${model}.`);
      }
      return { text, model, data };
    } catch (e) {
      errors.push(`${model}: ${e?.message || e}`);
      console.warn(`[Gemini Assistant] Modelo ${model} falhou na Interactions API:`, e);
    }
  }

  throw new Error(errors.length > 0 ? errors.join(' | ') : 'Não foi possível obter resposta do Gemini.');
}

/**
 * Consultora Offline Heurística Inteligente
 * Provê respostas excelentes e fundamentadas nos dados exatos mesmo sem internet ou sem chave API configurada
 */
function generateSmartOfflineAdvice(userText, ctx, hadApiError = false) {
  const query = userText.toLowerCase();
  let content = '';

  const saldoFmt = formatBRL(ctx.saldoLivre);
  const receitaFmt = formatBRL(ctx.receitaLiquidaReal);
  const fixasFmt = formatBRL(ctx.contasFixasVariaveis);
  const cartoesFmt = formatBRL(ctx.cartoesAtivosMes);
  const cofreFmt = formatBRL(ctx.totalCofre);
  const gatosFmt = formatBRL(ctx.gastosGatos);

  const asksAboutRecordAltering =
    query.includes('alterar') ||
    query.includes('mudar') ||
    query.includes('editar') ||
    query.includes('registro') ||
    query.includes('registros') ||
    query.includes('lançamento') ||
    query.includes('lancamento') ||
    query.includes('lançar') ||
    query.includes('lancar') ||
    query.includes('adicionar') ||
    query.includes('cadastrar') ||
    query.includes('excluir') ||
    query.includes('apagar') ||
    query.includes('consegue') ||
    query.includes('como funciona') ||
    query.includes('o que você faz') ||
    query.includes('o que voce faz');

  const asksAboutBankAudit =
    query.includes('extrato') ||
    query.includes('conciliar') ||
    query.includes('conciliação') ||
    query.includes('conciliacao') ||
    query.includes('conferir') ||
    query.includes('conferência') ||
    query.includes('conferencia') ||
    query.includes('bater') ||
    (query.includes('banco') && (query.includes('verific') || query.includes('compar') || query.includes('confer')));

  if (asksAboutBankAudit) {
    const lastRes = (typeof bankAuditState !== 'undefined') ? bankAuditState.lastResult : null;
    const lastSnippet = lastRes
      ? `\n\n* **Última conferência (${escapeHTML(lastRes.sourceName)}):** ✅ **${lastRes.matched.length}** batem, ⚠️ **${lastRes.valueMismatch.length}** divergência(s), 🚨 **${lastRes.missingInSystem.length}** faltam lançar e 📌 **${lastRes.missingInBank.length}** só no sistema.`
      : '';
    content = `
**Miau! Eu confiro o extrato do banco pra vocês na hora!** 🏦🐾

Eu cruzo cada movimentação do seu banco com os lançamentos de **${ctx.monthLabel}** no painel e mostro:

* **✅ O que bate certinho** (e ainda aviso se algo já pago no banco ainda está marcado como *Pendente* aqui para você confirmar com 1 clique!).
* **🚨 O que está no banco mas faltou lançar** (com botão para lançar individualmente ou importar tudo de uma vez).
* **⚠️ Possíveis divergências de valor** (mesma conta, valor diferente).
* **📌 O que está no painel mas não apareceu no extrato**.

Aceito **CSV, OFX, Excel (.xlsx/.xls), TXT**, **PDF / Print** (com a chave Gemini) ou você pode simplesmente **colar as linhas do extrato**!${lastSnippet}

[action:uploadStatement|📎 Enviar Arquivo do Extrato] [action:openBankAudit|🏦 Colar Texto / Opções]
    `;
  } else if (asksAboutRecordAltering) {
    content = `
**Sim, com certeza!** 🐾 Eu consigo te ajudar a criar, visualizar e gerenciar registros e finanças do casal!

Veja as formas práticas de fazer isso comigo e pelo aplicativo:

* **1. Comandos Diretos no Chat:** Você pode me pedir em linguagem natural! Por exemplo:
  &bull; *"Mia, lançar despesa de R$ 50 no Mercado"*
  &bull; *"Adicionar ração de R$ 120 para os Gatos"*
  &bull; *"Registrar receita extra de R$ 300"*
  Eu detecto os valores e preparo o formulário pronto com 1 clique!
* **2. Formulário Rápido de Lançamento:** Você pode abrir o modal de novo lançamento a qualquer momento pelo botão abaixo.
* **3. Extrato & Edição:** Na aba **Extrato**, você encontra todos os lançamentos do mês, podendo **editar valores, filtrar por responsável (Victor, Rafaela ou Gatos) e excluir** qualquer item.
* **4. Checklist de Pagamentos:** Na aba **Contas & Pagamentos**, você pode validar boletos e contas pagas com 1 clique para entrarem direto no Extrato!
* **5. Faturas de Cartões:** Na aba **Cartões & Dívidas**, você pode alterar faturas manuais e parcelamentos mês a mês.

Escolha uma ação rápida abaixo para começar:
[action:openPayments|📋 Checklist de Contas] [action:openModal|➕ Novo Lançamento] [action:openExtrato|📋 Ir para Extrato]
    `;
  } else if (query.includes('pagamento') || query.includes('pagamentos') || query.includes('pagar') || query.includes('pendente') || query.includes('pendentes') || query.includes('boleto') || query.includes('boletos') || query.includes('checklist')) {
    const { items } = getMonthPaymentItems(currentMonth);
    const pendingBills = items.filter((b) => !b.isPaid);
    const pendingTotal = pendingBills.reduce((acc, b) => acc + (b.pendingAmount || 0), 0);
    const pendingListStr = pendingBills.slice(0, 4).map((b) => `&bull; **${escapeHTML(b.descricao)}**: ${formatBRL(b.pendingAmount)} (Vence dia ${b.diaVencimento})`).join('\n') + (pendingBills.length > 4 ? `\n&bull; *...e mais ${pendingBills.length - 4} conta(s).*` : '');

    content = `
Aqui está o status do **Checklist de Pagamentos** para **${ctx.monthLabel}**:

* **Contas Pendentes:** ${pendingBills.length > 0 ? `Vocês têm **${pendingBills.length} conta(s)** a pagar (totalizando **${formatBRL(pendingTotal)}**):` : '**Parabéns! Todas as contas do mês já foram validadas e pagas! 🎉**'}
${pendingBills.length > 0 ? pendingListStr : ''}

Ao pagar qualquer boleto ou fatura, validem na aba de Contas para que a despesa entre imediatamente no Extrato!

[action:openPayments|📋 Abrir Checklist de Pagamentos] [action:openModal|➕ Novo Lançamento]
    `;
  } else if (query.includes('cofre') || query.includes('dívida') || query.includes('divida') || query.includes('quitar') || query.includes('nubank')) {
    content = `
Aqui está o plano estratégico para o **Cofre de Regularização** (${cofreFmt}):

* **Mantenha o Congelamento:** O segredo do Modo Estabilização é **não** usar o salário do mês para pagar parcelas atrasadas picadas. Isso só prolonga a bola de neve.
* **Meta de Negociação com Desconto:** Bancos como Nubank e Inter oferecem até 70% a 90% de desconto à vista em campanhas como Desenrola Brasil ou feirões Serasa Limpa Nome após 180 a 360 dias.
* **Fundo de Quitação:** Separem 20% do **Saldo Livre mensal** (cerca de ${formatBRL(Math.max(0, ctx.saldoLivre * 0.2))}/mês) numa caixinha separada de rendimento 100% CDI.
* Quando essa caixinha atingir cerca de R$ 4.000 a R$ 6.000, vocês terão poder de fogo para ligar e quitar R$ 20.000+ de dívidas à vista!
    `;
  } else if (query.includes('gato') || query.includes('pet') || query.includes('ração') || query.includes('racao') || query.includes('areia')) {
    content = `
Com 5 gatinhos fofos na casa, o cuidado com eles é prioridade, mas dá para economizar muito com inteligência:

* **Ração em Grande Volume:** Comprar sacos de 10,1kg a 15kg (em vez de pacotinhos de 1kg a 3kg) reduz o custo por quilo em até **35%**. Em lojas como Petlove com plano de assinatura (com 10% a 15% OFF) vocês poupam dezenas de reais todo mês.
* **Areia Sanitária:** Areias biodegradáveis ou argila de boa granulação compradas em fardos de 20kg rendem muito mais e mantêm as caixas limpas por mais tempo sem desperdício.
* **Gasto atual de ${gatosFmt} no mês:** Está super controlado! Criem uma caixinha de "Saúde dos Bichanos" guardando R$ 50/mês para consultas e vacinas anuais sem sustos.
    `;
  } else if (query.includes('saldo livre') || query.includes('guardar') || query.includes('investir') || query.includes('onde alocar')) {
    content = `
Com o **Saldo Livre de ${saldoFmt}** em ${ctx.monthLabel}, aqui está a distribuição ideal recomendada para Victor & Rafaela:

* **50% (${formatBRL(ctx.saldoLivre * 0.5)}) para Reserva de Emergência:** Manter em CDB com liquidez diária ou Tesouro Selic até atingir 3 meses de contas básicas (${formatBRL((ctx.contasFixasVariaveis + ctx.cartoesAtivosMes) * 3)}).
* **30% (${formatBRL(ctx.saldoLivre * 0.3)}) para o Fundo de Quitação do Cofre:** Acumular caixa para negociar as dívidas congeladas com desconto gigante.
* **20% (${formatBRL(ctx.saldoLivre * 0.2)}) para Lazer & Recompensa do Casal:** Manter o equilíbrio emocional e a cumplicidade é essencial para o sucesso a longo prazo!
    `;
  } else if (query.includes('diagnóstico') || query.includes('diagnostico') || query.includes('resumo') || query.includes('contas')) {
    const statusSaude = ctx.saldoLivre > 0 ? 'Positiva e no caminho certo! ✅' : 'Exige atenção para não fechar no vermelho! ⚠️';
    content = `
**Diagnóstico Financeiro de ${ctx.monthLabel}:**

* **Saúde Geral:** ${statusSaude}
* **Receita Líquida Real:** ${receitaFmt}
* **Contas Fixas & Variáveis:** ${fixasFmt} (${((ctx.contasFixasVariaveis / (ctx.receitaLiquidaReal || 1)) * 100).toFixed(0)}% da renda)
* **Cartões Ativos:** ${cartoesFmt} (${((ctx.cartoesAtivosMes / (ctx.receitaLiquidaReal || 1)) * 100).toFixed(0)}% da renda)
* **Saldo Livre:** **${saldoFmt}**
* **Cofre Isolado:** ${cofreFmt} (parabéns por mantê-lo congelado sem contaminar o mês operacional!)

**Dica de ouro:** As maiores despesas do mês estão em: ${ctx.topCategorias.join(', ') || 'distribuição equilibrada'}. Fiquem atentos a compras por impulso nos cartões ativos para manter o saldo livre sempre acima de R$ 1.500.
    `;
  } else {
    content = `
Entendido! Analisando o orçamento de **${ctx.monthLabel}**:

* Vocês têm **${receitaFmt}** de receita real e despesas operacionais de **${formatBRL(ctx.contasFixasVariaveis + ctx.cartoesAtivosMes)}**.
* O **Saldo Livre atual é de ${saldoFmt}**, o que dá uma margem segura para o casal.
* **Lembrete do Modo Estabilização:** Os cartões ativos (Mercado Pago, Pan/BMG, Santander) devem ser pagos integralmente todo mês. Evitem ao máximo parcelar faturas de cartões ativos.
* Se precisarem de uma simulação específica para uma compra, corte de custo ou negociação de dívida, é só me perguntar!
    `;
  }

  let footer = '';
  if (hadApiError) {
    footer = `\n\n*(Nota: Ocorreu uma oscilação na conexão com a API Gemini, então gerei esta análise com a inteligência heurística local dos seus dados).*`;
  } else if (!getGeminiApiKey()) {
    footer = `\n\n💡 *Dica da Mia: Para respostas ainda mais profundas e personalizadas com o Google Gemini, adicione sua chave gratuita clicando na chavinha 🔑 acima!*`;
  }

  return content.trim() + footer;
}

/**
 * Adiciona uma mensagem visualmente na janela do chat
 */
function appendChatMessageToUI(role, rawText) {
  const container = document.getElementById('ai-chat-messages');
  if (!container) return;

  const isUser = role === 'user';
  const wrapper = document.createElement('div');
  wrapper.className = `flex gap-2.5 items-start ${isUser ? 'flex-row-reverse' : ''}`;

  const avatar = document.createElement('div');
  if (isUser) {
    avatar.className = 'w-7 h-7 rounded-full bg-slate-800 text-white flex items-center justify-center shrink-0 mt-0.5 text-[11px] font-bold';
    let userInit = 'V';
    try {
      if (typeof currentUser !== 'undefined' && currentUser) {
        userInit = currentUser[0].toUpperCase();
      }
    } catch (e) {
      userInit = 'V';
    }
    avatar.textContent = userInit;
  } else {
    avatar.className = 'w-7 h-7 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white shrink-0 mt-0.5 shadow-sm text-[11px]';
    avatar.innerHTML = '<i class="fa-solid fa-cat"></i>';
  }

  const bubble = document.createElement('div');
  if (isUser) {
    bubble.className = 'bg-indigo-600 text-white p-3 rounded-2xl rounded-tr-sm shadow-xs max-w-[85%] text-xs leading-relaxed whitespace-pre-wrap';
    bubble.textContent = rawText;
  } else {
    bubble.className = 'bg-white border border-indigo-100/90 p-3.5 rounded-2xl rounded-tl-sm text-slate-700 shadow-2xs max-w-[88%] text-xs leading-relaxed space-y-2';
    bubble.innerHTML = formatMarkdownToHTML(rawText);
  }

  wrapper.appendChild(avatar);
  wrapper.appendChild(bubble);
  container.appendChild(wrapper);
}

/**
 * Converte Markdown simples para HTML seguro, com suporte a botões de ação interativos
 */
function formatMarkdownToHTML(text) {
  if (!text) return '';

  const actionPlaceholders = [];
  // Formato: [action:openModal|➕ Novo Lançamento] ou [action:prefillModal:DATA|✅ Confirmar]
  let safeRaw = text.replace(/\[action:([a-zA-Z0-9_-]+)(?::([^\|\]]+))?\|([^\]]+)\]/g, (match, act, data, label) => {
    const key = `___MIA_ACTION_PLACEHOLDER_${actionPlaceholders.length}___`;
    const safeData = data ? encodeURIComponent(decodeURIComponent(data)) : '';
    const safeLabel = escapeHTML(label.trim());
    const btnHtml = `<button type="button" onclick="executeMiaAction('${act}', '${safeData}')" class="inline-flex items-center gap-1.5 px-3 py-1.5 my-1 mr-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 active:scale-95 border border-indigo-200/90 rounded-lg text-xs font-semibold shadow-2xs transition cursor-pointer select-none"><i class="fa-solid fa-arrow-up-right-from-square text-[10px] text-indigo-500"></i> ${safeLabel}</button>`;
    actionPlaceholders.push({ key, btnHtml });
    return key;
  });

  let html = escapeHTML(safeRaw);

  // **negrito**
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

  // *itálico*
  html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');

  // Listas com bullet points (* ou - ou &bull;)
  const lines = html.split('\n');
  let inList = false;
  let formattedLines = [];

  for (let line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('&bull; ') || trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
      if (!inList) {
        formattedLines.push('<ul class="list-disc list-inside space-y-1 my-1.5 text-slate-700">');
        inList = true;
      }
      const itemContent = trimmed.replace(/^(&bull;|\*|-)\s+/, '');
      formattedLines.push(`<li>${itemContent}</li>`);
    } else {
      if (inList) {
        formattedLines.push('</ul>');
        inList = false;
      }
      if (trimmed.length > 0) {
        formattedLines.push(`<p>${trimmed}</p>`);
      }
    }
  }

  if (inList) {
    formattedLines.push('</ul>');
  }

  let finalHtml = formattedLines.join('');

  // Restaura os botões de ação interativos
  actionPlaceholders.forEach(({ key, btnHtml }) => {
    finalHtml = finalHtml.replaceAll(key, btnHtml);
  });

  return finalHtml;
}

/**
 * Garante que o scroll vá até o fim da conversa
 */
function scrollAIChatToBottom() {
  const container = document.getElementById('ai-chat-messages');
  if (container) {
    container.scrollTop = container.scrollHeight;
  }
}



// ============================================================
// 15. MIA IA — CONFERÊNCIA / CONCILIAÇÃO DE EXTRATO BANCÁRIO
// ============================================================

const bankAuditState = {
  file: null,
  rawItems: [],
  sourceName: '',
  monthId: '',
  scope: 'all',
  isCardBill: false,
  ignoreInternal: true,
  bankMeta: null,
  activeTab: 'missing',
  selectedMissingIds: new Set(),
  categoryOverrides: {},
  lastResult: null,
  lastSummaryText: '',
  dropzoneBound: false
};

const BANK_AUDIT_STOPWORDS = new Set([
  'pix', 'enviado', 'recebido', 'transferencia', 'transf', 'pagamento', 'pagto', 'pag',
  'compra', 'debito', 'credito', 'cartao', 'ted', 'doc', 'boleto', 'fatura', 'conta',
  'de', 'do', 'da', 'dos', 'das', 'para', 'por', 'em', 'no', 'na', 'nos', 'nas', 'com',
  'ltda', 'sa', 'me', 'epp', 'eireli', 'br', 'brasil', 'sp', 'rj', 'mg', 'rs', 'pr', 'sc',
  'valor', 'saldo', 'taxa', 'tarifa', 'ref', 'mensal', 'mensalidade'
]);

function openBankAuditModal(prefillText = null) {
  const modal = document.getElementById('modal-bank-audit');
  if (!modal) return;

  // Popula seletor de mês
  const monthSel = document.getElementById('bank-audit-month');
  if (monthSel) {
    const prev = bankAuditState.monthId || currentMonth;
    let html = `<option value="auto">✨ Detectar automaticamente pelas datas do extrato</option>`;
    MONTHS_LIST.forEach((m) => {
      html += `<option value="${m.id}">${escapeHTML(m.label)}</option>`;
    });
    monthSel.innerHTML = html;
    if (prev === 'auto' || MONTHS_LIST.some((m) => m.id === prev)) {
      monthSel.value = prev;
    } else {
      monthSel.value = currentMonth;
    }
  }

  // Popula seletor de escopo (Todos, Somente Conta, ou Cartões Ativos)
  const scopeSel = document.getElementById('bank-audit-scope');
  if (scopeSel) {
    const prevScope = bankAuditState.scope || 'all';
    const activeCards = (dbState?.cards || []).filter((c) => c.status === 'ativo');
    let html = `
      <option value="all">📋 Todos os lançamentos do mês (Conta + Cartões)</option>
      <option value="conta">🏦 Somente Conta (Pix / Dinheiro / Débito)</option>
    `;
    activeCards.forEach((c) => {
      html += `<option value="${c.id}">💳 Cartão ${escapeHTML(c.nome)} (${escapeHTML(c.titular)})</option>`;
    });
    scopeSel.innerHTML = html;
    if (Array.from(scopeSel.options).some((o) => o.value === prevScope)) {
      scopeSel.value = prevScope;
    } else {
      scopeSel.value = 'all';
    }
  }

  const cardBillChk = document.getElementById('bank-audit-is-card-bill');
  if (cardBillChk) cardBillChk.checked = !!bankAuditState.isCardBill;

  const ignoreInternalChk = document.getElementById('bank-audit-ignore-internal');
  if (ignoreInternalChk) ignoreInternalChk.checked = bankAuditState.ignoreInternal !== false;

  if (typeof prefillText === 'string' && prefillText.trim()) {
    const txtEl = document.getElementById('bank-audit-text');
    if (txtEl) txtEl.value = prefillText;
    resetBankAuditView();
  } else if (bankAuditState.lastResult && bankAuditState.rawItems.length > 0) {
    // Se já há conferência carregada, re-renderiza atualizada
    const inputSec = document.getElementById('bank-audit-input-section');
    const resSec = document.getElementById('bank-audit-results-section');
    if (inputSec) inputSec.classList.add('hidden');
    if (resSec) resSec.classList.remove('hidden');
    const updated = reconcileBankStatement(
      bankAuditState.rawItems,
      bankAuditState.monthId,
      bankAuditState.scope,
      bankAuditState.sourceName,
      {
        ignoreInternal: bankAuditState.ignoreInternal !== false,
        bankMeta: bankAuditState.bankMeta
      }
    );
    bankAuditState.lastResult = updated;
    bankAuditState.lastSummaryText = buildBankAuditPlainSummary(updated);
    renderBankAuditResults(updated);
  } else {
    resetBankAuditView();
  }

  // Vincula drag & drop uma única vez
  if (!bankAuditState.dropzoneBound) {
    const dz = document.getElementById('bank-audit-dropzone');
    if (dz) {
      ['dragenter', 'dragover'].forEach((ev) => {
        dz.addEventListener(ev, (e) => {
          e.preventDefault();
          e.stopPropagation();
          dz.classList.add('border-indigo-500', 'bg-indigo-100/70');
        });
      });
      ['dragleave', 'drop'].forEach((ev) => {
        dz.addEventListener(ev, (e) => {
          e.preventDefault();
          e.stopPropagation();
          dz.classList.remove('border-indigo-500', 'bg-indigo-100/70');
        });
      });
      dz.addEventListener('drop', (e) => {
        const files = e.dataTransfer?.files;
        if (files && files.length > 0) {
          setBankAuditFile(files[0]);
        }
      });
      bankAuditState.dropzoneBound = true;
    }
  }

  modal.classList.remove('hidden');
}

function closeBankAuditModal() {
  const modal = document.getElementById('modal-bank-audit');
  if (modal) modal.classList.add('hidden');
}

function onBankAuditScopeChange() {
  const scopeVal = document.getElementById('bank-audit-scope')?.value || 'all';
  const cardBillChk = document.getElementById('bank-audit-is-card-bill');
  if (!cardBillChk) return;
  const isSpecificCard = scopeVal !== 'all' && scopeVal !== 'conta';
  cardBillChk.checked = isSpecificCard;
}

function onBankAuditIgnoreInternalToggle(checked) {
  bankAuditState.ignoreInternal = !!checked;
  recomputeBankAuditIfOpen();
}

function setBankAuditFile(file) {
  bankAuditState.file = file || null;
  const pill = document.getElementById('bank-audit-file-pill');
  const nameEl = document.getElementById('bank-audit-file-name');
  if (file && pill && nameEl) {
    nameEl.textContent = `${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB)`;
    pill.classList.remove('hidden');
  } else if (pill) {
    pill.classList.add('hidden');
  }
}

function handleBankAuditFileSelect(e) {
  const file = e?.target?.files?.[0] || null;
  if (file) setBankAuditFile(file);
}

function clearBankAuditFile() {
  const fileInput = document.getElementById('bank-audit-file');
  if (fileInput) fileInput.value = '';
  setBankAuditFile(null);
}

function resetBankAuditView() {
  const inputSec = document.getElementById('bank-audit-input-section');
  const resSec = document.getElementById('bank-audit-results-section');
  const loading = document.getElementById('bank-audit-loading');
  if (inputSec) inputSec.classList.remove('hidden');
  if (resSec) resSec.classList.add('hidden');
  if (loading) loading.classList.add('hidden');
}

function setBankAuditLoading(isLoading, message = 'Mia está lendo e cruzando seu extrato com os lançamentos do painel...') {
  const loading = document.getElementById('bank-audit-loading');
  const textEl = document.getElementById('bank-audit-loading-text');
  const btn = document.getElementById('bank-audit-analyze-btn');
  if (textEl) textEl.textContent = message;
  if (loading) loading.classList.toggle('hidden', !isLoading);
  if (btn) btn.disabled = !!isLoading;
}

/**
 * Lê arquivo texto como UTF-8 e faz fallback para ISO-8859-1 (comum em bancos brasileiros)
 */
async function readFileAsTextSmart(file) {
  const buffer = await file.arrayBuffer();
  const utf8 = new TextDecoder('utf-8').decode(buffer);
  if (utf8.includes('\uFFFD')) {
    try {
      return new TextDecoder('iso-8859-1').decode(buffer);
    } catch (e) {
      return utf8;
    }
  }
  return utf8;
}

/**
 * Converte valor monetário de extrato bancário mantendo sinal (-1 despesa, +1 receita, 0 neutro)
 */
function parseBankAmountBR(rawVal) {
  if (rawVal === null || rawVal === undefined) return null;
  if (typeof rawVal === 'number') {
    if (isNaN(rawVal) || rawVal === 0) return null;
    return {
      amount: Math.round(Math.abs(rawVal) * 100) / 100,
      sign: rawVal < 0 ? -1 : 1
    };
  }
  let s = String(rawVal).trim();
  if (!s) return null;

  let sign = 0;
  // Padrão contábil: (150,00)
  if (/^\(.*\)$/.test(s)) {
    sign = -1;
    s = s.slice(1, -1).trim();
  }
  // Sufixos D (Débito) / C (Crédito)
  if (/\bD\s*$/i.test(s) || /\(\s*-\s*\)/.test(s)) {
    sign = -1;
    s = s.replace(/\bD\s*$/i, '').replace(/\(\s*-\s*\)/g, '').trim();
  } else if (/\bC\s*$/i.test(s) || /\(\s*\+\s*\)/.test(s)) {
    sign = 1;
    s = s.replace(/\bC\s*$/i, '').replace(/\(\s*\+\s*\)/g, '').trim();
  }
  // Sinal negativo/positivo na frente ou atrás (ex: "-150,00", "R$ -150,00", "150,00-")
  if (/^-/.test(s) || /R\$\s*-/i.test(s) || /-\s*$/.test(s)) {
    sign = -1;
    s = s.replace(/-/g, '').trim();
  } else if (/^\+/.test(s) || /R\$\s*\+/i.test(s) || /\+\s*$/.test(s)) {
    sign = 1;
    s = s.replace(/\+/g, '').trim();
  }

  const num = parseDecimalBR(s);
  if (isNaN(num) || num <= 0) return null;
  return {
    amount: Math.round(Math.abs(num) * 100) / 100,
    sign: sign || 1
  };
}

/**
 * Converte datas de extratos bancários (DD/MM/YYYY, DD/MM/YY, DD/MM, YYYY-MM-DD, YYYYMMDD, serial Excel)
 */
function parseBankDateBR(rawVal, fallbackYear = null) {
  if (rawVal === null || rawVal === undefined || rawVal === '') return null;
  const defYear = parseInt(fallbackYear, 10) || parseInt((currentMonth || '2026-12').split('-')[0], 10) || new Date().getFullYear();

  if (rawVal instanceof Date && !isNaN(rawVal.getTime())) {
    const y = rawVal.getFullYear();
    const m = String(rawVal.getMonth() + 1).padStart(2, '0');
    const d = String(rawVal.getDate()).padStart(2, '0');
    return { dateStr: `${y}-${m}-${d}`, monthId: `${y}-${m}` };
  }

  // Serial numérico do Excel (ex: 46350)
  if (typeof rawVal === 'number' && rawVal > 25000 && rawVal < 70000) {
    const utcDays = Math.floor(rawVal - 25569);
    const dt = new Date(utcDays * 86400 * 1000);
    if (!isNaN(dt.getTime())) {
      const y = dt.getUTCFullYear();
      const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
      const d = String(dt.getUTCDate()).padStart(2, '0');
      return { dateStr: `${y}-${m}-${d}`, monthId: `${y}-${m}` };
    }
  }

  const s = String(rawVal).trim();
  if (!s) return null;

  // OFX YYYYMMDD...
  let m = s.match(/^(\d{4})(\d{2})(\d{2})/);
  if (m) {
    const y = parseInt(m[1], 10), mo = parseInt(m[2], 10), d = parseInt(m[3], 10);
    if (y >= 2000 && y <= 2100 && mo >= 1 && mo <= 12 && d >= 1 && d <= 31) {
      return { dateStr: `${m[1]}-${m[2]}-${m[3]}`, monthId: `${m[1]}-${m[2]}` };
    }
  }

  // ISO YYYY-MM-DD ou YYYY/MM/DD
  m = s.match(/(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
  if (m) {
    const y = parseInt(m[1], 10), mo = parseInt(m[2], 10), d = parseInt(m[3], 10);
    if (y >= 2000 && y <= 2100 && mo >= 1 && mo <= 12 && d >= 1 && d <= 31) {
      const ms = String(mo).padStart(2, '0'), ds = String(d).padStart(2, '0');
      return { dateStr: `${y}-${ms}-${ds}`, monthId: `${y}-${ms}` };
    }
  }

  // BR DD/MM/YYYY ou DD-MM-YYYY ou DD/MM/YY
  m = s.match(/(\d{1,2})[-/](\d{1,2})[-/](\d{2,4})/);
  if (m) {
    const d = parseInt(m[1], 10), mo = parseInt(m[2], 10);
    let y = parseInt(m[3], 10);
    if (y < 100) y += 2000;
    if (y >= 2000 && y <= 2100 && mo >= 1 && mo <= 12 && d >= 1 && d <= 31) {
      const ms = String(mo).padStart(2, '0'), ds = String(d).padStart(2, '0');
      return { dateStr: `${y}-${ms}-${ds}`, monthId: `${y}-${ms}` };
    }
  }

  // BR curto DD/MM
  m = s.match(/^(\d{1,2})\/(\d{1,2})(?:\b|$)/);
  if (m) {
    const d = parseInt(m[1], 10), mo = parseInt(m[2], 10);
    if (mo >= 1 && mo <= 12 && d >= 1 && d <= 31) {
      const ms = String(mo).padStart(2, '0'), ds = String(d).padStart(2, '0');
      return { dateStr: `${defYear}-${ms}-${ds}`, monthId: `${defYear}-${ms}` };
    }
  }

  return null;
}

function isSummaryOrHeaderLine(desc) {
  const norm = normalizeTextSimple(desc);
  if (!norm) return true;
  const monthNamesRx = '(?:janeiro|fevereiro|marco|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro)';
  const ignorePatterns = [
    /^saldo\b/,
    /\bsaldo c\/c\b/,
    /\bsaldo anterior\b/,
    /\bsaldo inicial\b/,
    /\bsaldo do dia\b/,
    /\bsaldo final\b/,
    /\bsaldo atual\b/,
    /\bsaldo total\b/,
    /\bsaldo disponivel\b/,
    /\bsaldo bloqueado\b/,
    /^\(?\s*disponivel\s*\+\s*vinculado/,
    /^s\s*a\s*l\s*d\s*o$/,
    /^total\b/,
    /^subtotal\b/,
    /^total de entradas\b/,
    /^total de saidas\b/,
    /^entradas\b(?:\s*:|$)/,
    /^saidas\b(?:\s*:|$)/,
    /^titular\b/,
    /^resumo\b/,
    /^extrato de conta\b/,
    /^extrato da conta\b/,
    /^detalhe dos movimentos\b/,
    /^data descricao\b/,
    /^data\s+historico\b/,
    /^id da operacao\b/,
    /^cpf\/cnpj\b/,
    /^agencia\b[\s:]/,
    /^conta\b[\s:]/,
    /^periodo\b[\s:]/,
    /^data de geracao\b/,
    /^pagina\b/,
    /^\d{1,3}\s+de\s+\d{1,3}$/,
    /^atendimento ao cliente\b/,
    /^central de relacionamento\b/,
    /^atendimento em libras\b/,
    /^sac\s*-/,
    /^ouvidoria\b/,
    /ligacoes originadas de celular/,
    /ligacoes fixo/,
    /whatsapp$/,
    /https?:\/\//,
    /^portal de ajuda\b/,
    /^encontre nossos canais\b/,
    /voce tem alguma duvida/,
    /instituicao de pagamento ltda/,
    /\b0800[\s-]*\d{3}[\s-]*\d{4}\b/,
    /^(?:\(\d{2}\)\s*)?\d{4}-\d{4}(?:\s|$)/,
    /\b\d{4}-\d{4}\b.*(?:celular|whatsapp|central|ligacoes|fixo)/,
    /camscanner/,
    new RegExp(`^(?:(?:segunda|terca|quarta|quinta|sexta|sabado|domingo)(?:-feira)?[\\s,]*)?\\d{1,2}\\s+de\\s+${monthNamesRx}\\s+de\\s+\\d{4}(?:\\s+r\\$\\s*[+-]?\\s*[\\d.,]+)?$`),
    /^\d{1,3}\/\d{1,3}$/,
    /^\d{10,16}$/
  ];
  return ignorePatterns.some((rx) => rx.test(norm));
}

function resolveBankItemType(sign, isCardBill, desc = '', explicitType = null) {
  if (explicitType === 'despesa' || explicitType === 'receita') return explicitType;
  const norm = normalizeTextSimple(desc);
  if (isCardBill) {
    // Em fatura de cartão, positivos são despesas e negativos são estorno/pagamento de fatura
    if (sign < 0 || /\b(pagamento recebido|estorno|credito na fatura|desconto fatura)\b/.test(norm)) {
      return 'receita';
    }
    return 'despesa';
  }
  return sign < 0 ? 'despesa' : 'receita';
}

/**
 * Parser determinístico de arquivos OFX (bancos brasileiros)
 */
function parseOFXStatement(text, isCardBill = false) {
  const items = [];
  if (!text) return items;
  const blocks = text.match(/<STMTTRN>[\s\S]*?(?:<\/STMTTRN>|(?=<STMTTRN>|<\/BANKTRANLIST>))/gi) || [];

  blocks.forEach((blk, idx) => {
    const getTag = (tag) => {
      const rx = new RegExp(`<${tag}>([^<\\r\\n]+)`, 'i');
      const m = blk.match(rx);
      return m ? m[1].trim() : '';
    };
    const amtRaw = getTag('TRNAMT');
    const dtRaw = getTag('DTPOSTED');
    const memo = getTag('MEMO');
    const name = getTag('NAME');
    const trnType = getTag('TRNTYPE').toUpperCase();

    const desc = [name, memo].filter(Boolean).join(' - ').replace(/\s+/g, ' ').trim() || 'Lançamento Bancário';
    if (isSummaryOrHeaderLine(desc)) return;

    const parsedAmt = parseBankAmountBR(amtRaw);
    if (!parsedAmt) return;

    let sign = parsedAmt.sign;
    if (trnType === 'DEBIT' || trnType === 'PAYMENT' || trnType === 'FEE' || trnType === 'POS') sign = -1;
    else if (trnType === 'CREDIT' || trnType === 'DEP') sign = 1;

    const parsedDate = parseBankDateBR(dtRaw);
    const tipo = resolveBankItemType(sign, isCardBill, desc);

    items.push({
      id: `bank_ofx_${idx + 1}`,
      data: parsedDate?.dateStr || '',
      mes: parsedDate?.monthId || '',
      descricao: desc,
      valor: parsedAmt.amount,
      tipo
    });
  });

  return items;
}

/**
 * Parser de linha CSV respeitando aspas
 */
function parseCSVLine(line, delimiter = ',') {
  const result = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === delimiter && !inQuotes) {
      result.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  result.push(cur.trim());
  return result;
}

/**
 * Converte matriz de linhas (CSV ou Excel) em itens normalizados de extrato
 */
function parseTabularRowsToItems(rows, isCardBill = false, fallbackYear = null) {
  const items = [];
  if (!Array.isArray(rows) || rows.length === 0) return items;

  // Localiza linha de cabeçalho nas primeiras 20 linhas (Inter/Santander/Itaú colocam metadados no topo)
  let headerRowIdx = -1;
  let colMap = { date: -1, desc: -1, descExtra: -1, value: -1, debit: -1, credit: -1, type: -1 };

  const scanLimit = Math.min(20, rows.length);
  for (let r = 0; r < scanLimit; r++) {
    const row = rows[r];
    if (!Array.isArray(row) || row.length < 2) continue;
    const normCells = row.map((c) => normalizeTextSimple(c));

    let foundDate = -1, foundDesc = -1, foundDescExtra = -1, foundVal = -1, foundDebit = -1, foundCredit = -1, foundType = -1;
    normCells.forEach((cell, cIdx) => {
      if (!cell) return;
      if (foundDate < 0 && /^(data|dt|date|dia|release_date|data lancamento|data movimento|data da transacao)/.test(cell)) {
        foundDate = cIdx;
      } else if (foundDebit < 0 && /\b(debito|saida|saidas|debit|despesa)\b/.test(cell) && !cell.includes('saldo')) {
        foundDebit = cIdx;
      } else if (foundCredit < 0 && /\b(credito|entrada|entradas|credit|receita)\b/.test(cell) && !cell.includes('saldo')) {
        foundCredit = cIdx;
      } else if (foundVal < 0 && /\b(valor|amount|quantia|total|net_amount|valor \(r\$\)|valor r\$)\b/.test(cell) && !cell.includes('saldo')) {
        foundVal = cIdx;
      } else if (foundType < 0 && /^(tipo|d\/c|dc|natureza|operacao|type)$/.test(cell)) {
        foundType = cIdx;
      } else if (/\b(descricao|descri|historico|lancamento|titulo|title|memo|estabelecimento|beneficiario|detalhe|transaction_type)\b/.test(cell)) {
        if (foundDesc < 0) foundDesc = cIdx;
        else if (foundDescExtra < 0) foundDescExtra = cIdx;
      }
    });

    if (foundDate >= 0 && (foundVal >= 0 || foundDebit >= 0 || foundCredit >= 0)) {
      headerRowIdx = r;
      colMap = { date: foundDate, desc: foundDesc, descExtra: foundDescExtra, value: foundVal, debit: foundDebit, credit: foundCredit, type: foundType };
      break;
    }
    if (foundDesc >= 0 && (foundVal >= 0 || foundDebit >= 0 || foundCredit >= 0)) {
      headerRowIdx = r;
      colMap = { date: foundDate, desc: foundDesc, descExtra: foundDescExtra, value: foundVal, debit: foundDebit, credit: foundCredit, type: foundType };
      break;
    }
  }

  // Fallback sem cabeçalho: detecta colunas por padrão nas primeiras linhas com conteúdo
  const startRow = headerRowIdx >= 0 ? headerRowIdx + 1 : 0;
  if (headerRowIdx < 0) {
    for (let r = 0; r < Math.min(10, rows.length); r++) {
      const row = rows[r];
      if (!Array.isArray(row) || row.length < 2) continue;
      let dCol = -1, vCol = -1, tCol = -1;
      row.forEach((cell, idx) => {
        if (dCol < 0 && parseBankDateBR(cell, fallbackYear)) dCol = idx;
        else if (vCol < 0 && parseBankAmountBR(cell) && /[\d.,]/.test(String(cell))) vCol = idx;
        else if (tCol < 0 && String(cell || '').trim().length >= 3 && !/^\d+$/.test(String(cell).trim())) tCol = idx;
      });
      if (vCol >= 0 && (dCol >= 0 || tCol >= 0)) {
        colMap = { date: dCol, desc: tCol, descExtra: -1, value: vCol, debit: -1, credit: -1, type: -1 };
        break;
      }
    }
  }

  // Detecta se é fatura Nubank CSV padrão (date,title,amount) onde todos valores são positivos
  let autoCardBill = isCardBill;
  if (!autoCardBill && headerRowIdx >= 0) {
    const hdrNorm = rows[headerRowIdx].map((c) => normalizeTextSimple(c)).join('|');
    if (hdrNorm === 'date|title|amount' || hdrNorm.includes('fatura') || hdrNorm.includes('estabelecimento')) {
      autoCardBill = true;
    }
  }

  for (let r = startRow; r < rows.length; r++) {
    const row = rows[r];
    if (!Array.isArray(row) || row.every((c) => !String(c ?? '').trim())) continue;

    const rawDate = colMap.date >= 0 ? row[colMap.date] : '';
    const parsedDate = parseBankDateBR(rawDate, fallbackYear);

    // Descrição
    const descParts = [];
    if (colMap.desc >= 0 && String(row[colMap.desc] ?? '').trim()) descParts.push(String(row[colMap.desc]).trim());
    if (colMap.descExtra >= 0 && String(row[colMap.descExtra] ?? '').trim()) {
      const extra = String(row[colMap.descExtra]).trim();
      if (!descParts.includes(extra)) descParts.push(extra);
    }
    let desc = descParts.join(' - ').replace(/\s+/g, ' ').trim();
    if (!desc) {
      // Pega a primeira célula textual razoável da linha
      const fallbackCell = row.find((c, idx) => idx !== colMap.date && idx !== colMap.value && idx !== colMap.debit && idx !== colMap.credit && String(c ?? '').trim().length >= 3);
      desc = fallbackCell ? String(fallbackCell).trim() : '';
    }
    if (!desc || isSummaryOrHeaderLine(desc)) continue;

    // Valor e tipo
    let amount = 0;
    let sign = -1;
    let explicitType = null;

    if (colMap.debit >= 0 || colMap.credit >= 0) {
      const deb = colMap.debit >= 0 ? parseBankAmountBR(row[colMap.debit]) : null;
      const cred = colMap.credit >= 0 ? parseBankAmountBR(row[colMap.credit]) : null;
      if (deb && deb.amount > 0) {
        amount = deb.amount;
        sign = -1;
        explicitType = 'despesa';
      } else if (cred && cred.amount > 0) {
        amount = cred.amount;
        sign = 1;
        explicitType = 'receita';
      }
    }

    if (amount <= 0 && colMap.value >= 0) {
      const valParsed = parseBankAmountBR(row[colMap.value]);
      if (valParsed && valParsed.amount > 0) {
        amount = valParsed.amount;
        sign = valParsed.sign;
      }
    }

    if (amount <= 0) continue;

    if (!explicitType && colMap.type >= 0) {
      const tNorm = normalizeTextSimple(row[colMap.type]);
      if (/^(d|deb|debito|saida|despesa|-)$/.test(tNorm)) explicitType = 'despesa';
      else if (/^(c|cred|credito|entrada|receita|\+)$/.test(tNorm)) explicitType = 'receita';
    }

    const tipo = resolveBankItemType(sign, autoCardBill, desc, explicitType);

    items.push({
      id: `bank_tab_${items.length + 1}`,
      data: parsedDate?.dateStr || '',
      mes: parsedDate?.monthId || '',
      descricao: desc,
      valor: amount,
      tipo
    });
  }

  return items;
}

function parseCSVStatement(text, isCardBill = false, fallbackYear = null) {
  const clean = String(text || '').replace(/^\uFEFF/, '');
  const lines = clean.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length === 0) return [];

  // Detecta delimitador dominante (; vs , vs \t)
  const sample = lines.slice(0, 15).join('\n');
  const counts = {
    ';': (sample.match(/;/g) || []).length,
    ',': (sample.match(/,/g) || []).length,
    '\t': (sample.match(/\t/g) || []).length
  };
  let delimiter = ';';
  if (counts['\t'] > counts[';'] && counts['\t'] > counts[',']) delimiter = '\t';
  else if (counts[','] > counts[';'] && counts[';'] < 2) delimiter = ',';

  const rows = lines.map((line) => parseCSVLine(line, delimiter));
  return parseTabularRowsToItems(rows, isCardBill, fallbackYear);
}

function parseExcelStatement(arrayBuffer, isCardBill = false, fallbackYear = null) {
  if (typeof XLSX === 'undefined') {
    throw new Error('Biblioteca de leitura de Excel (XLSX) não carregada.');
  }
  const wb = XLSX.read(arrayBuffer, { type: 'array', cellDates: false });
  let allItems = [];
  for (const sheetName of wb.SheetNames) {
    const sheet = wb.Sheets[sheetName];
    const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, raw: true, defval: '' });
    const parsed = parseTabularRowsToItems(rows, isCardBill, fallbackYear);
    if (parsed.length > 0) {
      allItems = allItems.concat(parsed);
      break;
    }
  }
  return allItems;
}

/**
 * Parser inteligente para texto colado de extrato bancário (1 linha por item ou bloco multi-linha)
 */
function parseTextStatement(text, isCardBill = false, fallbackYear = null) {
  const clean = String(text || '').replace(/^\uFEFF/, '').trim();
  if (!clean) return [];

  // Se parecer CSV (muitos ; ou , consistentes), tenta CSV primeiro
  const rawLines = clean.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const semiCount = rawLines.filter((l) => (l.match(/;/g) || []).length >= 2).length;
  if (semiCount >= Math.max(2, Math.floor(rawLines.length * 0.5))) {
    const csvItems = parseCSVStatement(clean, isCardBill, fallbackYear);
    if (csvItems.length > 0) return csvItems;
  }

  const items = [];
  // Expressão para valor monetário brasileiro/internacional (inclui "R$ -1.007,09", "-150,00", "150,00 D/C", "(150,00)")
  const amountRx = /((?:[+-]\s*)?(?:R\$\s*)?(?:[+-]\s*)?(?:\d{1,3}(?:\.\d{3})+|\d+)(?:,\d{2}|\.\d{2})(?:\s*[-+DC])?|\((?:R\$\s*)?(?:\d{1,3}(?:\.\d{3})+|\d+)(?:,\d{2}|\.\d{2})\))/gi;
  const dateRx = /(\b\d{4}[-/]\d{1,2}[-/]\d{1,2}\b|\b\d{1,2}[-/]\d{1,2}(?:[-/]\d{2,4})?\b)/;
  const opIdRx = /\b(\d{10,16})\b/;

  // Detecta se o texto tem coluna dupla "Valor | Saldo" (comum em PDFs do Mercado Pago, Inter, Santander, etc.)
  const hasSaldoHeader = /\bsaldo\b/i.test(clean);
  const linesWithTwoAmounts = rawLines.filter((l) => !isSummaryOrHeaderLine(l) && Array.from(l.matchAll(amountRx)).length >= 2).length;
  const hasRunningBalanceCol = hasSaldoHeader || linesWithTwoAmounts >= 2;

  let currentContextDate = null;
  let pendingDescParts = [];
  let awaitingSubtitle = false;
  let skipNextBareAmount = false;

  const isSummaryValueLead = (ln) => {
    const n = normalizeTextSimple(ln);
    return /^(?:saldo inicial|saldo final|saldo disponivel|saldo total|entradas|saidas|titular|detalhe dos movimentos)\b/.test(n);
  };
  const isDayGroupHeader = (ln) => {
    const n = normalizeTextSimple(ln);
    return /^(?:(?:segunda|terca|quarta|quinta|sexta|sabado|domingo)(?:-feira)?[\s,]*)?\d{1,2}\s+de\s+(?:janeiro|fevereiro|marco|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro)\s+de\s+\d{4}(?:\s+r\$\s*[+-]?\s*[\d.,]+)?$/.test(n);
  };
  const newTxTitleStartRx = /^(?:pix|envio\s+pix|recebimento\s+pix|pagamento|pagto|dinheiro|rendimentos?|remuneracao|reembolso|transf|ted|doc|compra|debito|credito|estorno|resgate|aplicacao)\b/i;

  for (let i = 0; i < rawLines.length; i++) {
    const line = rawLines[i];
    if (isSummaryOrHeaderLine(line)) {
      if (isSummaryValueLead(line)) {
        pendingDescParts = [];
        awaitingSubtitle = false;
        skipNextBareAmount = true;
      } else if (isDayGroupHeader(line)) {
        pendingDescParts = [];
        awaitingSubtitle = false;
        skipNextBareAmount = false;
      }
      continue;
    }

    // Linha só com data (comum ao copiar do Nubank/Inter/Mercado Pago/Santander/BMG)
    const onlyDateMatch = line.match(/^(\d{1,2}[-/]\d{1,2}(?:[-/]\d{2,4})?|\d{4}[-/]\d{1,2}[-/]\d{1,2})$/);
    if (onlyDateMatch) {
      const d = parseBankDateBR(onlyDateMatch[1], fallbackYear);
      if (d) currentContextDate = d;
      awaitingSubtitle = false;
      skipNextBareAmount = false;
      continue;
    }

    const amtMatches = Array.from(line.matchAll(amountRx));
    if (amtMatches.length === 0) {
      // Em extratos estilo Santander (OCR), o complemento/beneficiário aparece logo APÓS a linha "-R$ X R$ Y"
      if (awaitingSubtitle && items.length > 0 && line.length >= 2 && line.length <= 120) {
        const cleanedSub = line.replace(opIdRx, ' ').replace(/\s+/g, ' ').trim();
        if (cleanedSub.length >= 2 && !isSummaryOrHeaderLine(cleanedSub) && !newTxTitleStartRx.test(cleanedSub)) {
          items[items.length - 1].descricao = `${items[items.length - 1].descricao} ${cleanedSub}`.replace(/\s+/g, ' ').trim();
          awaitingSubtitle = false;
          continue;
        }
        awaitingSubtitle = false;
      }

      // Linha de descrição (incluindo descrições quebradas entre linhas ou quebras de página em PDFs do Mercado Pago)
      const dateInLine = line.match(dateRx);
      if (dateInLine) {
        const d = parseBankDateBR(dateInLine[1], fallbackYear);
        if (d) currentContextDate = d;
        const rest = line.replace(dateInLine[0], ' ').replace(opIdRx, ' ').replace(/\s+/g, ' ').trim();
        if (rest.length >= 2 && !isSummaryOrHeaderLine(rest)) pendingDescParts.push(rest);
      } else if (line.length >= 2 && line.length <= 140) {
        // Ignora linhas soltas que são apenas ID numérico ou texto de rodapé
        const cleanedPart = line.replace(opIdRx, ' ').replace(/\s+/g, ' ').trim();
        if (cleanedPart.length >= 2 && !isSummaryOrHeaderLine(cleanedPart)) {
          pendingDescParts.push(cleanedPart);
        }
      }
      continue;
    }

    // Detecta linha contendo apenas valor monetário (ex: valor do cabeçalho "Saldo inicial\nR$ 5.858,66" ou "-R$ 40,90 R$ 0,11")
    let lineWithoutAmtsAndIds = line;
    const dateMatchPre = line.match(dateRx);
    if (dateMatchPre) lineWithoutAmtsAndIds = lineWithoutAmtsAndIds.replace(dateMatchPre[0], ' ');
    amtMatches.forEach((m) => {
      lineWithoutAmtsAndIds = lineWithoutAmtsAndIds.replace(m[0], ' ');
    });
    const opIdMatchPre = lineWithoutAmtsAndIds.match(opIdRx);
    if (opIdMatchPre) lineWithoutAmtsAndIds = lineWithoutAmtsAndIds.replace(opIdMatchPre[0], ' ');
    const bareText = lineWithoutAmtsAndIds.replace(/^[-•–|:\s]+|[-•–|:\s]+$/g, '').replace(/\s+/g, ' ').trim();

    if (skipNextBareAmount && !bareText) {
      skipNextBareAmount = false;
      continue;
    }
    skipNextBareAmount = false;

    // Em extratos com "Valor | Saldo", pega sempre o penúltimo valor (Valor da transação, não o Saldo acumulado)
    let chosenAmtToken = amtMatches[amtMatches.length - 1][0];
    if (amtMatches.length >= 2 && hasRunningBalanceCol) {
      chosenAmtToken = amtMatches[amtMatches.length - 2][0];
    }

    const parsedAmt = parseBankAmountBR(chosenAmtToken);
    if (!parsedAmt) continue;

    // Extrai data da linha (ou usa data de contexto de bloco multi-linha)
    const dateMatch = dateMatchPre;
    let parsedDate = dateMatch ? parseBankDateBR(dateMatch[1], fallbackYear) : currentContextDate;
    if (dateMatch && parsedDate) currentContextDate = parsedDate;

    // Extrai ID da operação (ex: Mercado Pago 12-13 dígitos ou CNPJ)
    const opId = opIdMatchPre ? opIdMatchPre[1] : '';
    let desc = bareText;

    // Detecta palavra de coluna de tipo (ex: BMG: "Débito R$ 4,20", "Crédito R$ 20,00", "Saldo R$ 0,00")
    let columnTypeSign = null;
    const descNormForCol = normalizeTextSimple(desc);
    const trailingColMatch = descNormForCol.match(/(?:^|\s)(debito|credito|saldo)$/);
    if (trailingColMatch) {
      const colWord = trailingColMatch[1];
      if (colWord === 'saldo') {
        pendingDescParts = [];
        awaitingSubtitle = false;
        continue;
      }
      columnTypeSign = colWord === 'credito' ? 1 : -1;
      // Remove apenas a palavra da coluna no final (mantendo ex: "COMPRA DEBITO - BARUERI")
      desc = desc.replace(/(?:^|\s)(?:D[eé]bito|Cr[eé]dito|Saldo)\s*$/i, '').replace(/^[-•–|:\s]+|[-•–|:\s]+$/g, '').replace(/\s+/g, ' ').trim();
    }

    const isAmountOnlyLine = !desc && !dateMatch;

    // Une partes pendentes (ex: descrição quebrada entre páginas no PDF do Mercado Pago ou wrap OCR no BMG/Santander)
    if (pendingDescParts.length > 0) {
      const pendingText = pendingDescParts.join(' ').replace(/\s+/g, ' ').trim();
      pendingDescParts = [];
      if (!desc || desc.length < 2) {
        desc = pendingText;
      } else {
        const descLooksLikeTail = desc.length <= 45 && !newTxTitleStartRx.test(desc);
        const pendingLooksIncomplete = /\b(pix|pagamento|dinheiro|enviado|recebido|envio|recebimento|cofrinho|de|da|do|e|paes|com)\b/i.test(pendingText);
        if (descLooksLikeTail || pendingLooksIncomplete) {
          desc = `${pendingText} ${desc}`.replace(/\s+/g, ' ').trim();
        }
      }
    }

    if (!desc || isSummaryOrHeaderLine(desc)) {
      awaitingSubtitle = false;
      continue;
    }

    // Em texto colado sem sinal explícito (+/- ou D/C), prioriza coluna Débito/Crédito, depois palavras-chave
    const hasExplicitSign = /[+-]|\b[DC]\s*$/i.test(chosenAmtToken) || /^\(/.test(chosenAmtToken.trim());
    let sign = parsedAmt.sign;
    if (!hasExplicitSign) {
      if (columnTypeSign !== null) {
        sign = columnTypeSign;
      } else {
        const norm = normalizeTextSimple(desc);
        if (/\b(salario|pix recebido|recebimento pix|recebido|recebimento|deposito|ted recebida|dinheiro retirado|resgate|rendimento|remuneracao|reembolso|estorno|credito)\b/.test(norm)) {
          sign = 1;
        } else {
          sign = -1;
        }
      }
    }

    const tipo = resolveBankItemType(sign, isCardBill, desc);

    const itemObj = {
      id: `bank_txt_${items.length + 1}`,
      data: parsedDate?.dateStr || '',
      mes: parsedDate?.monthId || '',
      descricao: desc,
      valor: parsedAmt.amount,
      tipo
    };
    if (opId) itemObj.opId = opId;
    items.push(itemObj);

    // Ativa leitura de linha complementar logo abaixo (padrão Santander OCR: [data] / [título] / [valor saldo] / [detalhe])
    awaitingSubtitle = isAmountOnlyLine && columnTypeSign === null;
  }

  return items;
}

/**
 * Extrai metadados de resumo do cabeçalho de extratos bancários em texto (ex: Mercado Pago, Inter, Nubank)
 */
function extractBankMetaFromText(rawText) {
  const txt = String(rawText || '');
  if (!txt) return null;

  const parseField = (rx) => {
    const m = txt.match(rx);
    if (!m) return null;
    const raw = String(m[1] || '').trim();
    const isNeg = /(?:^-|R\$\s*-)/i.test(raw);
    const cleaned = raw.replace(/R\$/gi, '').replace(/[+\-\s]/g, '');
    const num = parseDecimalBR(cleaned);
    if (isNaN(num)) return null;
    const rounded = Math.round(Math.abs(num) * 100) / 100;
    return isNeg && rounded !== 0 ? -rounded : rounded;
  };

  const moneyCap = '((?:[+-]\\s*)?(?:R\\$\\s*)?(?:[+-]\\s*)?(?:\\d{1,3}(?:\\.\\d{3})+|\\d+)(?:,\\d{2}|\\.\\d{2}))';
  const saldoInicial = parseField(new RegExp(`saldo\\s+inicial\\s*:?\\s*${moneyCap}`, 'i'));
  let saldoFinal = parseField(new RegExp(`saldo\\s+final\\s*:?\\s*${moneyCap}`, 'i'));
  if (saldoFinal === null) {
    saldoFinal = parseField(new RegExp(`saldo\\s+dispon[ií]vel(?:\\s*\\([^)]*\\))?\\s*:?\\s*${moneyCap}`, 'i'));
  }
  const totalEntradas = parseField(new RegExp(`(?:total\\s+de\\s+)?entradas\\s*:?\\s*${moneyCap}`, 'i'));
  const totalSaidas = parseField(new RegExp(`(?:total\\s+de\\s+)?sa[ií]das\\s*:?\\s*${moneyCap}`, 'i'));

  let banco = '';
  const norm = normalizeTextSimple(txt);
  if (norm.includes('mercado pago')) banco = 'Mercado Pago';
  else if (norm.includes('banco bmg') || norm.includes('bancobmg') || /\bbmg\b/.test(norm)) banco = 'Banco BMG';
  else if (norm.includes('nubank') || norm.includes('nu pagamentos')) banco = 'Nubank';
  else if (norm.includes('banco inter')) banco = 'Inter';
  else if (norm.includes('santander')) banco = 'Santander';
  else if (norm.includes('itau')) banco = 'Itaú';
  else if (norm.includes('bradesco')) banco = 'Bradesco';
  else if (norm.includes('c6 bank')) banco = 'C6 Bank';
  else if (norm.includes('picpay')) banco = 'PicPay';

  const hasAnyNumber = [saldoInicial, saldoFinal, totalEntradas, totalSaidas].some((v) => v !== null);
  if (!hasAnyNumber && !banco) return null;

  return {
    banco: banco || null,
    saldoInicial,
    saldoFinal,
    totalEntradas: totalEntradas !== null ? Math.abs(totalEntradas) : null,
    totalSaidas: totalSaidas !== null ? Math.abs(totalSaidas) : null
  };
}

/**
 * Detecta se o usuário colou linhas de extrato bancário diretamente no chat da Mia
 */
function looksLikePastedBankStatement(text) {
  if (!text) return false;
  const lines = String(text).split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (lines.length < 2) return false;
  let linesWithMoney = 0;
  lines.forEach((l) => {
    if (/(?:R\$\s*)?[+-]?\s*(?:\d{1,3}(?:\.\d{3})+|\d+)[.,]\d{2}/.test(l)) {
      linesWithMoney++;
    }
  });
  return linesWithMoney >= 2;
}

/**
 * Extrai transações de PDF, imagem (print) ou texto não estruturado usando a API Google Gemini
 */
async function extractBankStatementWithGemini({ file = null, text = '', isCardBill = false, fallbackYear = null, onMeta = null }) {
  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    throw new Error('NO_GEMINI_KEY');
  }

  const defYear = parseInt(fallbackYear, 10) || parseInt((currentMonth || '2026-12').split('-')[0], 10) || new Date().getFullYear();

  const prompt = `Você é um extrator preciso de extratos bancários e faturas de cartão brasileiros (Mercado Pago, Banco BMG, Santander, Nubank, Inter, Itaú, Bradesco, C6, PicPay, etc.).
Extraia TODAS as transações financeiras presentes neste ${file ? 'documento/imagem' : 'texto'} e retorne APENAS um JSON válido (sem markdown, sem comentários, sem texto antes ou depois) no formato:
{
  "banco": "Nome do banco ou cartão se identificável",
  "saldoInicial": null,
  "saldoFinal": null,
  "totalEntradas": null,
  "totalSaidas": null,
  "itens": [
    {
      "data": "YYYY-MM-DD",
      "descricao": "Descrição limpa da transação",
      "idOperacao": "",
      "valor": 123.45,
      "tipo": "despesa"
    }
  ]
}
REGRAS:
- "valor" deve ser número positivo com ponto decimal (ex: 1007.09), lido SOMENTE da coluna "Valor" (NUNCA use a coluna "Saldo" acumulado).
- Valores negativos (ex: "R$ -1.007,09", "-R$ 40,90", "-45,78") ou marcados na coluna "Débito" devem ser "tipo": "despesa" com "valor" positivo (1007.09, 40.90, 45.78).
- Valores marcados na coluna "Crédito" ou entradas (salário, crédito de salário, Pix recebido, recebimento Pix, depósito, dinheiro retirado, resgate, rendimento, remuneração aplicação automática, reembolso, estorno) devem ser "tipo": "receita".
- "tipo" deve ser "despesa" (saída, pagamento, compra, compra débito, Pix enviado, envio Pix, dinheiro reservado${isCardBill ? ', compra na fatura do cartão' : ''}) ou "receita".
- Em extratos com descrição em 2 linhas (como Santander: título acima e complemento/estabelecimento/beneficiário abaixo do valor, ex: "Debito visa electron brasil" + "26/12 ebn .spotif"), junte ambas na mesma "descricao".
- Em PDFs com múltiplas páginas, UNA descrições quebradas entre o fim de uma página e o início da próxima.
- Se houver coluna "ID da operação" (código numérico de 10 a 16 dígitos), coloque-o em "idOperacao" e remova-o da "descricao".
- NÃO inclua CPF, CNPJ, agência, número de conta, telefones 0800/4002, páginas de "Atendimento ao cliente", marcas d'água (ex: CamScanner) ou cabeçalhos/rodapés na saída.
- Ignore linhas de "SALDO C/C", "Saldo anterior", "Saldo do dia", "Saldo final", cabeçalhos de dia (ex: "7 de Dezembro de 2026 R$ 22,86", "Segunda, 28 de dezembro de 2026"), "Detalhe dos movimentos", números de página ("1/13", "Página 1 de 2") e totais — use os resumos apenas nos campos numéricos opcionais "saldoInicial", "saldoFinal", "totalEntradas", "totalSaidas" (use null se não aparecerem; se só houver "Saldo Disponível", use-o em "saldoFinal").
- Em datas no formato DD-MM-YYYY ou DD/MM/YYYY converta para YYYY-MM-DD. Se não houver ano explícito, use ${defYear}.
- Extraia todos os itens de todas as páginas sem omitir nenhum.`;

  const inputItems = [{ type: 'text', text: prompt }];

  if (file) {
    const base64Data = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const res = String(reader.result || '');
        const commaIdx = res.indexOf(',');
        resolve(commaIdx >= 0 ? res.slice(commaIdx + 1) : res);
      };
      reader.onerror = () => reject(new Error('Falha ao ler o arquivo.'));
      reader.readAsDataURL(file);
    });
    const mimeType = file.type || (file.name.toLowerCase().endsWith('.pdf') ? 'application/pdf' : 'image/png');
    if (mimeType === 'application/pdf') {
      inputItems.push({
        type: 'document',
        data: base64Data,
        mime_type: 'application/pdf'
      });
    } else {
      inputItems.push({
        type: 'image',
        data: base64Data,
        mime_type: mimeType
      });
    }
  } else if (text) {
    inputItems.push({ type: 'text', text: `\nCONTEÚDO DO EXTRATO:\n${text.slice(0, 35000)}` });
  }

  const responseFormat = {
    type: 'text',
    mime_type: 'application/json',
    schema: {
      type: 'object',
      properties: {
        banco: { type: ['string', 'null'] },
        saldoInicial: { type: ['number', 'null'] },
        saldoFinal: { type: ['number', 'null'] },
        totalEntradas: { type: ['number', 'null'] },
        totalSaidas: { type: ['number', 'null'] },
        itens: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              data: { type: 'string' },
              descricao: { type: 'string' },
              idOperacao: { type: ['string', 'null'] },
              valor: { type: 'number' },
              tipo: { type: 'string', enum: ['despesa', 'receita'] }
            },
            required: ['data', 'descricao', 'valor', 'tipo']
          }
        }
      },
      required: ['itens']
    }
  };

  const modelConfigs = [
    { model: 'gemini-3.8-flash', generationConfig: { max_output_tokens: 32768, thinking_level: 'low' } },
    { model: 'gemini-3.5-flash-lite', generationConfig: { max_output_tokens: 32768 } }
  ];
  const errors = [];

  for (const cfg of modelConfigs) {
    try {
      const { text: rawOut } = await callGeminiInteractions({
        apiKey,
        input: inputItems,
        models: [cfg.model],
        generationConfig: cfg.generationConfig,
        responseFormat
      });
      const cleanedJson = rawOut.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```\s*$/i, '').trim();
      const parsed = JSON.parse(cleanedJson);
      const rawList = Array.isArray(parsed) ? parsed : (Array.isArray(parsed?.itens) ? parsed.itens : []);

      if (!Array.isArray(parsed) && parsed && typeof onMeta === 'function') {
        const parseOptNum = (v) => {
          if (v === null || v === undefined || v === '') return null;
          if (typeof v === 'number' && !isNaN(v)) return Math.round(v * 100) / 100;
          const p = parseDecimalBR(v);
          return isNaN(p) ? null : Math.round(p * 100) / 100;
        };
        const meta = {
          banco: parsed.banco ? String(parsed.banco).trim() : null,
          saldoInicial: parseOptNum(parsed.saldoInicial),
          saldoFinal: parseOptNum(parsed.saldoFinal),
          totalEntradas: parseOptNum(parsed.totalEntradas) !== null ? Math.abs(parseOptNum(parsed.totalEntradas)) : null,
          totalSaidas: parseOptNum(parsed.totalSaidas) !== null ? Math.abs(parseOptNum(parsed.totalSaidas)) : null
        };
        if (meta.banco || meta.saldoInicial !== null || meta.saldoFinal !== null || meta.totalEntradas !== null || meta.totalSaidas !== null) {
          onMeta(meta);
        }
      }

      return rawList
        .map((it, idx) => {
          const val = parseDecimalBR(it.valor);
          if (isNaN(val) || val <= 0) return null;
          const dt = parseBankDateBR(it.data, defYear);
          const desc = String(it.descricao || '').trim();
          if (!desc || isSummaryOrHeaderLine(desc)) return null;
          const tipo = (String(it.tipo || '').toLowerCase() === 'receita') ? 'receita' : 'despesa';
          const opId = String(it.idOperacao || it.opId || '').replace(/\D/g, '').trim();
          const itemObj = {
            id: `bank_ai_${idx + 1}`,
            data: dt?.dateStr || '',
            mes: dt?.monthId || '',
            descricao: desc,
            valor: Math.round(Math.abs(val) * 100) / 100,
            tipo
          };
          if (opId.length >= 6) itemObj.opId = opId;
          return itemObj;
        })
        .filter(Boolean);
    } catch (e) {
      errors.push(`${cfg.model}: ${e?.message || e}`);
      console.warn(`[Mia Extrato] Modelo ${cfg.model} falhou na extração:`, e);
    }
  }

  throw new Error(errors.length > 0 ? errors.join(' | ') : 'Não foi possível extrair os dados do arquivo com o Gemini.');
}

/**
 * Sugere categoria e responsável do sistema com base na descrição bancária
 */
function guessCategoryAndRespForBankItem(desc, tipo) {
  const norm = normalizeTextSimple(desc);
  const allCats = typeof getAllCategories === 'function' ? getAllCategories() : [];
  const pickCat = (preferredName, fallback = 'Outros') => {
    const exact = allCats.find((c) => normalizeTextSimple(c.name) === normalizeTextSimple(preferredName));
    if (exact) return exact.name;
    const partial = allCats.find((c) => normalizeTextSimple(c.name).includes(normalizeTextSimple(preferredName)));
    return partial ? partial.name : fallback;
  };

  if (tipo === 'receita') {
    if (norm.includes('victor')) return { categoria: pickCat('Salário Victor', 'Salário Victor'), responsavel: 'Victor' };
    if (norm.includes('rafa')) return { categoria: pickCat('Salário Rafaela', 'Salário Rafaela'), responsavel: 'Rafaela' };
    if (/\b(salario|pagto|folha|remuneracao)\b/.test(norm)) {
      const salCat = currentUser === 'Victor' ? 'Salário Victor' : 'Salário Rafaela';
      return { categoria: pickCat(salCat, salCat), responsavel: currentUser || 'Casa' };
    }
    return { categoria: pickCat('Outros', 'Outros'), responsavel: 'Casa' };
  }

  if (/\b(racao|petlove|cobasi|petz|whiskas|golden|premier)\b/.test(norm)) {
    return { categoria: pickCat('Pets / Gatos: Ração', 'Pets / Gatos'), responsavel: 'Gatos' };
  }
  if (/\b(areia|pipicat|katbom|granulado)\b/.test(norm)) {
    return { categoria: pickCat('Pets / Gatos: Areia', 'Pets / Gatos'), responsavel: 'Gatos' };
  }
  if (/\b(vet|veterinar|clinica pet|gato|gatos)\b/.test(norm)) {
    return { categoria: pickCat('Pets / Gatos: Veterinário', 'Pets / Gatos'), responsavel: 'Gatos' };
  }
  if (/dinheiro reservado emergencia|\b(emergencias?|reserva|caixinha|cdb|tesouro|poupanca)\b/.test(norm)) {
    return { categoria: pickCat('Reserva de Emergência', 'Reserva de Emergência'), responsavel: 'Casa' };
  }
  if (/\b(pagamento\s+(?:de\s+)?(?:fatura|cartao)|cartao\s+(?:de\s+)?credito|fatura)\b/.test(norm)) {
    return { categoria: pickCat('Cartão de Crédito', 'Cartão de Crédito'), responsavel: 'Casa' };
  }
  if (/\b(aluguel|condominio|quintoandar|imobiliaria)\b/.test(norm)) {
    return { categoria: pickCat('Moradia', 'Moradia'), responsavel: 'Casa' };
  }
  if (/\b(telefonica|vivo|claro|tim|oi|enel|eletropaulo|cpfl|cemig|sabesp|comgas|das mei|mei|internet|energia|agua|gas)\b/.test(norm)) {
    return { categoria: pickCat('Contas de Consumo', 'Contas de Consumo'), responsavel: 'Casa' };
  }
  if (/\b(mercado|supermercado|carrefour|sendas|assai|companhia brasileira de distribuicao|atacadao|extra|pao de acucar|dia |oxxo|hortifruti|mercadinho|market point|mercado autonomo|comercial de alimentos|banri alimentos|ika comercio de alimentos|paes e doces|panificadora|acougue|padaria|feira|sonda|hirota)\b/.test(norm)) {
    return { categoria: pickCat('Mercado', 'Mercado'), responsavel: 'Casa' };
  }
  if (/\b(ifood|rappi|uber eats|99 food|99food|keeta|arcos dourados|mcdonalds|mc donalds|burger|burguer|pizza|lanchonete|restaurante|pastel|sushi|bk |habibs|subway|outback|fabrica de bolos|bolo|doceria|confeitaria)\b/.test(norm)) {
    return { categoria: pickCat('Delivery', 'Delivery'), responsavel: 'Casa' };
  }
  if (/\b(uber|99app|99pop|99 tecnologia|posto|combustiveis|combustivel|shell|ipiranga|petrobras|gasolina|etanol|estacionamentos|estacionamento|sem parar|pedagio|bilhete unico|metro)\b/.test(norm)) {
    return { categoria: pickCat('Transporte', 'Transporte'), responsavel: 'Casa' };
  }
  if (/\b(wellhub|gympass|totalpass|academia|drogasil|droga raia|drogaria|farmacia|pague menos|ultrafarma|panvel|clinica|medico|dentista|laboratorio|fleury|exame|barbearia)\b/.test(norm)) {
    return { categoria: pickCat('Saúde', 'Saúde'), responsavel: 'Casa' };
  }
  if (/\b(google brasil pagamentos|apple\.com|spotif|netflix|disney|hbo|prime video|amazon prime|playstation|psn|steam|xbox|cinema|ingresso|show|bar )\b/.test(norm)) {
    return { categoria: pickCat('Lazer', 'Lazer'), responsavel: 'Casa' };
  }
  if (/\b(daiso|utilidades|leroy|telhanorte|c&c|tok stok|tokstok|magazine|shopee|mercado livre|amazon)\b/.test(norm)) {
    return { categoria: pickCat('Compras da Casa', 'Outros'), responsavel: 'Casa' };
  }
  if (/\b(mercado pago|picpay|santander|pan|bmg|nubank|inter|itau|bradesco)\b/.test(norm)) {
    return { categoria: pickCat('Cartão de Crédito', 'Cartão de Crédito'), responsavel: 'Casa' };
  }

  return { categoria: pickCat('Outros', 'Outros'), responsavel: 'Casa' };
}

/**
 * Calcula similaridade semântica leve (0 a 1) entre descrições de banco e do sistema
 */
function computeDescSimilarity(a, b) {
  const tokenize = (s) => {
    const clean = normalizeTextSimple(s).replace(/[^a-z0-9\s]/g, ' ');
    return Array.from(new Set(
      clean.split(/\s+/).filter((w) => w.length >= 2 && !BANK_AUDIT_STOPWORDS.has(w))
    ));
  };
  const normA = normalizeTextSimple(a);
  const normB = normalizeTextSimple(b);
  if (!normA || !normB) return 0;
  if (normA === normB) return 1;
  if (normA.length >= 4 && normB.includes(normA)) return 0.85;
  if (normB.length >= 4 && normA.includes(normB)) return 0.85;

  const tokA = tokenize(a);
  const tokB = tokenize(b);
  if (tokA.length === 0 || tokB.length === 0) return 0;

  let overlap = 0;
  tokA.forEach((ta) => {
    if (tokB.some((tb) => tb === ta || (ta.length >= 4 && tb.startsWith(ta)) || (tb.length >= 4 && ta.startsWith(tb)))) {
      overlap++;
    }
  });

  return overlap / Math.max(1, Math.min(tokA.length, tokB.length));
}

function getDaysDiffBetweenDates(dateA, dateB) {
  if (!dateA || !dateB) return null;
  const tA = new Date(`${dateA}T12:00:00`).getTime();
  const tB = new Date(`${dateB}T12:00:00`).getTime();
  if (isNaN(tA) || isNaN(tB)) return null;
  return Math.round(Math.abs(tA - tB) / 86400000);
}

/**
 * Identifica movimentações internas / ruídos de extrato que não representam gasto ou renda real:
 * - pares de reembolso/estorno com mesmo ID da operação (ou valor igual em até 1 dia)
 * - giros de Cofrinho/Caixinha (preservando "Dinheiro reservado Emergências" como reserva real!)
 * - rendimentos automáticos de conta (centavos)
 * - transferências Pix entre o próprio casal (Victor/Rafaela)
 */
function classifyBankItemsInternalStatus(items) {
  const list = (items || []).map((it) => ({
    ...it,
    internalReason: null,
    internalLabel: null
  }));
  const pairedIdx = new Set();

  // 1) Reembolso / estorno pareado pelo mesmo opId (ex: Mercado Pago Compra garantida)
  for (let i = 0; i < list.length; i++) {
    if (pairedIdx.has(i)) continue;
    const a = list[i];
    const aOp = String(a.opId || '').trim();
    if (!aOp) continue;
    for (let j = i + 1; j < list.length; j++) {
      if (pairedIdx.has(j)) continue;
      const b = list[j];
      const bOp = String(b.opId || '').trim();
      if (!bOp || aOp !== bOp) continue;
      if (a.tipo !== b.tipo && Math.abs((a.valor || 0) - (b.valor || 0)) <= 0.02) {
        pairedIdx.add(i);
        pairedIdx.add(j);
        a.internalReason = 'reembolso_pareado';
        a.internalLabel = 'Reembolso / Estorno';
        b.internalReason = 'reembolso_pareado';
        b.internalLabel = 'Reembolso / Estorno';
        break;
      }
    }
  }

  // 2) Fallback de reembolso / estorno sem opId (tipo oposto, mesmo valor ±0,02, ≤1 dia e descrição de estorno)
  const refundRx = /\b(reembolso|estorno|devolucao|cancelamento|compra garantida)\b/;
  for (let i = 0; i < list.length; i++) {
    if (pairedIdx.has(i)) continue;
    const a = list[i];
    const aNorm = normalizeTextSimple(a.descricao);
    for (let j = i + 1; j < list.length; j++) {
      if (pairedIdx.has(j)) continue;
      const b = list[j];
      if (a.tipo === b.tipo) continue;
      if (Math.abs((a.valor || 0) - (b.valor || 0)) > 0.02) continue;
      const bNorm = normalizeTextSimple(b.descricao);
      if (!refundRx.test(aNorm) && !refundRx.test(bNorm)) continue;
      const days = getDaysDiffBetweenDates(a.data, b.data);
      if (days !== null && days > 1) continue;
      pairedIdx.add(i);
      pairedIdx.add(j);
      a.internalReason = 'reembolso_pareado';
      a.internalLabel = 'Reembolso / Estorno';
      b.internalReason = 'reembolso_pareado';
      b.internalLabel = 'Reembolso / Estorno';
      break;
    }
  }

  // 3) Regras por descrição: Cofrinho (exceto Emergências), Rendimentos, Pix entre o casal
  for (let i = 0; i < list.length; i++) {
    const it = list[i];
    if (it.internalReason) continue;
    const norm = normalizeTextSimple(it.descricao);

    // Exceção explícita: "Dinheiro reservado Emergências" (sem "cofrinho") é reserva real!
    const isEmergencyReserve = /\bdinheiro\s+reservado\s+emergencias?\b/.test(norm) && !norm.includes('cofrinho');
    if (isEmergencyReserve) continue;

    // Cofrinho / Caixinha (giros internos)
    if (
      /\b(dinheiro retirado cofrinho|dinheiro reservado cofrinho|resgate cofrinho|aplicacao cofrinho|cofrinho da virada|cofrinho)\b/.test(norm)
      || (/\bcaixinha\b/.test(norm) && !/\bemergencias?\b/.test(norm))
    ) {
      it.internalReason = 'cofrinho';
      it.internalLabel = 'Cofrinho';
      continue;
    }

    // Rendimentos automáticos de conta (Mercado Pago, Santander, Nubank, etc.)
    if (/^rendimentos?\b|\b(rendimento automatico|rendimento conta|rendimento aplicacao|remuneracao aplicacao|aplicacao automatica|juros conta)\b/.test(norm)) {
      it.internalReason = 'rendimento';
      it.internalLabel = 'Rendimento';
      continue;
    }

    // Transferência Pix entre o próprio casal (exclui salário)
    if (/(?:\bpix\s+(?:enviado|recebido)\b|\b(?:envio|recebimento)\s+pix\b)/.test(norm) && /\b(victor|rafaela)\b/.test(norm) && !/\bsalario\b/.test(norm)) {
      it.internalReason = 'transferencia_interna';
      it.internalLabel = 'Transferência interna';
      continue;
    }
  }

  return list;
}

/**
 * Motor determinístico de conciliação: Extrato Bancário x Lançamentos do Painel
 */
function reconcileBankStatement(bankItems, selectedMonth = 'auto', scope = 'all', sourceName = 'Extrato', options = {}) {
  const allCardIds = getAllCardIds();
  const ignoreInternal = typeof options.ignoreInternal === 'boolean'
    ? options.ignoreInternal
    : (bankAuditState.ignoreInternal !== false);
  const bankMeta = options.bankMeta !== undefined ? options.bankMeta : (bankAuditState.bankMeta || null);

  const cleanBankItems = (bankItems || []).map((it, idx) => ({
    ...it,
    id: it.id || `bank_it_${idx + 1}`,
    valor: Math.round((parseFloat(it.valor) || 0) * 100) / 100
  })).filter((it) => it.valor > 0);

  // Determina mês(es) alvo
  let targetMonths = [];
  if (selectedMonth && selectedMonth !== 'auto') {
    targetMonths = [selectedMonth];
  } else {
    const detected = Array.from(new Set(cleanBankItems.map((it) => it.mes).filter(Boolean))).sort();
    targetMonths = detected.length > 0 ? detected : [currentMonth];
  }

  // Se o usuário escolheu um mês específico, filtra itens do banco que pertencem explicitamente a outro mês apenas se houver mistura; mantém itens sem data
  const bankItemsInScope = (selectedMonth && selectedMonth !== 'auto')
    ? cleanBankItems.filter((it) => !it.mes || it.mes === selectedMonth)
    : cleanBankItems;
  const scopedRawBankItems = bankItemsInScope.length > 0 ? bankItemsInScope : cleanBankItems;

  // Classifica e separa movimentações internas (cofrinho, reembolsos pareados, rendimentos, Pix entre casal)
  const classifiedBankItems = classifyBankItemsInternalStatus(scopedRawBankItems);
  const detectedInternal = classifiedBankItems.filter((it) => !!it.internalReason);
  const internalItems = ignoreInternal
    ? detectedInternal.map((it) => {
      const guess = guessCategoryAndRespForBankItem(it.descricao, it.tipo);
      return {
        ...it,
        suggestedCategory: guess.categoria,
        suggestedResponsavel: guess.responsavel
      };
    })
    : [];
  const effectiveBankItems = ignoreInternal
    ? classifiedBankItems.filter((it) => !it.internalReason)
    : classifiedBankItems;

  // Coleta lançamentos do sistema nos meses alvo + escopo selecionado
  let systemTxs = [];
  targetMonths.forEach((mId) => {
    systemTxs = systemTxs.concat(getTransactionsForMonth(mId));
  });

  if (scope === 'conta') {
    systemTxs = systemTxs.filter((tx) => !getLinkedCardId(tx) && !allCardIds.has(tx.formaPagamento));
  } else if (scope && scope !== 'all') {
    systemTxs = systemTxs.filter((tx) => getLinkedCardId(tx) === scope || tx.formaPagamento === scope);
  }

  // Normaliza tipo efetivo do sistema (terceiros que somam receita contam como receita)
  const getSysType = (tx) => (tx.tipo === 'receita' || (tx.tipo === 'terceiros' && tx.terceiroModo === 'somar_receita')) ? 'receita' : 'despesa';

  const usedBank = new Set();
  const usedSys = new Set();
  const matched = [];
  const valueMismatch = [];

  // PASSO 1: Correspondência exata de valor (tolerância R$ 0,02) + mesmo tipo
  const exactCandidates = [];
  effectiveBankItems.forEach((bItem) => {
    systemTxs.forEach((sysTx) => {
      if (getSysType(sysTx) !== bItem.tipo) return;
      const sysVal = Math.round((parseFloat(sysTx.valor) || 0) * 100) / 100;
      const valDiff = Math.abs(bItem.valor - sysVal);
      if (valDiff > 0.02) return;

      const sim = computeDescSimilarity(bItem.descricao, sysTx.descricao);
      const sysDate = getTransactionDueDate(sysTx);
      const daysDiff = getDaysDiffBetweenDates(bItem.data, sysDate);

      let score = 100 - valDiff * 100;
      score += sim * 60;
      if (daysDiff !== null) {
        if (daysDiff === 0) score += 30;
        else if (daysDiff <= 2) score += 22;
        else if (daysDiff <= 5) score += 14;
        else if (daysDiff <= 12) score += 6;
      }

      exactCandidates.push({ bItem, sysTx, score, sim, daysDiff });
    });
  });

  exactCandidates.sort((a, b) => b.score - a.score);
  exactCandidates.forEach((cand) => {
    if (usedBank.has(cand.bItem.id) || usedSys.has(cand.sysTx.id)) return;
    usedBank.add(cand.bItem.id);
    usedSys.add(cand.sysTx.id);
    const isPendingInSystem = cand.sysTx.status !== 'pago' && cand.sysTx.status !== 'recebido';
    matched.push({
      bankItem: cand.bItem,
      sysTx: cand.sysTx,
      score: Math.round(cand.score),
      isPendingInSystem
    });
  });

  // PASSO 2: Possível divergência de valor (mesmo tipo + alta similaridade de descrição)
  const mismatchCandidates = [];
  effectiveBankItems.forEach((bItem) => {
    if (usedBank.has(bItem.id)) return;
    systemTxs.forEach((sysTx) => {
      if (usedSys.has(sysTx.id)) return;
      if (getSysType(sysTx) !== bItem.tipo) return;

      const sim = computeDescSimilarity(bItem.descricao, sysTx.descricao);
      if (sim < 0.45) return;

      const sysVal = Math.round((parseFloat(sysTx.valor) || 0) * 100) / 100;
      const maxVal = Math.max(bItem.valor, sysVal, 1);
      const relDiff = Math.abs(bItem.valor - sysVal) / maxVal;
      const sysDate = getTransactionDueDate(sysTx);
      const daysDiff = getDaysDiffBetweenDates(bItem.data, sysDate);

      let score = sim * 100 - relDiff * 25;
      if (daysDiff !== null && daysDiff <= 7) score += 15;

      mismatchCandidates.push({ bItem, sysTx, score, sim, diff: Math.round((bItem.valor - sysVal) * 100) / 100 });
    });
  });

  mismatchCandidates.sort((a, b) => b.score - a.score);
  mismatchCandidates.forEach((cand) => {
    if (usedBank.has(cand.bItem.id) || usedSys.has(cand.sysTx.id)) return;
    usedBank.add(cand.bItem.id);
    usedSys.add(cand.sysTx.id);
    valueMismatch.push({
      bankItem: cand.bItem,
      sysTx: cand.sysTx,
      diff: cand.diff,
      similarity: cand.sim
    });
  });

  // PASSO 3: Restantes — Faltam lançar no sistema x Só existem no sistema
  const missingInSystem = effectiveBankItems
    .filter((bItem) => !usedBank.has(bItem.id))
    .map((bItem) => {
      const guess = guessCategoryAndRespForBankItem(bItem.descricao, bItem.tipo);
      return {
        ...bItem,
        suggestedCategory: guess.categoria,
        suggestedResponsavel: guess.responsavel
      };
    });

  const missingInBank = systemTxs.filter((sysTx) => !usedSys.has(sysTx.id));

  // Totais comparativos
  const sumByType = (arr, typeGetter, valGetter, t) =>
    Math.round(arr.filter((x) => typeGetter(x) === t).reduce((acc, x) => acc + (parseFloat(valGetter(x)) || 0), 0) * 100) / 100;

  const bankEntradas = sumByType(effectiveBankItems, (x) => x.tipo, (x) => x.valor, 'receita');
  const bankSaidas = sumByType(effectiveBankItems, (x) => x.tipo, (x) => x.valor, 'despesa');
  const sysEntradas = sumByType(systemTxs, (x) => getSysType(x), (x) => x.valor, 'receita');
  const sysSaidas = sumByType(systemTxs, (x) => getSysType(x), (x) => x.valor, 'despesa');
  const pendingConfirmedCount = matched.filter((m) => m.isPendingInSystem).length;
  const matchRate = effectiveBankItems.length > 0 ? Math.round((matched.length / effectiveBankItems.length) * 100) : 100;

  const monthLabels = targetMonths.map((id) => {
    const obj = MONTHS_LIST.find((m) => m.id === id) || buildMonthObject(id);
    return obj ? obj.short : id;
  });

  return {
    sourceName,
    targetMonths,
    monthLabelText: monthLabels.join(', '),
    scope,
    totalBankItems: effectiveBankItems.length,
    totalRawBankItems: classifiedBankItems.length,
    totalSystemTxs: systemTxs.length,
    matched,
    valueMismatch,
    missingInSystem,
    missingInBank,
    internalItems,
    internalIgnoredCount: internalItems.length,
    internalDetectedCount: detectedInternal.length,
    ignoreInternalApplied: ignoreInternal,
    bankMeta,
    pendingConfirmedCount,
    matchRate,
    bankEntradas,
    bankSaidas,
    sysEntradas,
    sysSaidas
  };
}

/**
 * Lê e extrai transações de um arquivo de extrato bancário (OFX, CSV, Excel, TXT, PDF ou Print)
 */
async function parseBankStatementFile(file, { isCardBill = false, fallbackYear = null, onProgress = null, onMeta = null } = {}) {
  const ext = (file.name.split('.').pop() || '').toLowerCase();
  const report = (msg) => {
    if (typeof onProgress === 'function') onProgress(msg);
  };
  const reportMeta = (meta) => {
    if (meta && typeof onMeta === 'function') onMeta(meta);
  };

  if (ext === 'ofx' || ext === 'qfx') {
    const text = await readFileAsTextSmart(file);
    return parseOFXStatement(text, isCardBill);
  }
  if (ext === 'csv') {
    const text = await readFileAsTextSmart(file);
    reportMeta(extractBankMetaFromText(text));
    const csvItems = parseCSVStatement(text, isCardBill, fallbackYear);
    return csvItems.length > 0 ? csvItems : parseTextStatement(text, isCardBill, fallbackYear);
  }
  if (ext === 'xlsx' || ext === 'xls') {
    const buf = await file.arrayBuffer();
    return parseExcelStatement(buf, isCardBill, fallbackYear);
  }
  if (ext === 'txt') {
    const text = await readFileAsTextSmart(file);
    reportMeta(extractBankMetaFromText(text));
    const txtItems = parseTextStatement(text, isCardBill, fallbackYear);
    if (txtItems.length === 0 && getGeminiApiKey()) {
      report('Usando a IA Gemini para extrair movimentações do arquivo TXT...');
      return await extractBankStatementWithGemini({ text, isCardBill, fallbackYear, onMeta: reportMeta });
    }
    return txtItems;
  }
  if (['pdf', 'png', 'jpg', 'jpeg', 'webp'].includes(ext)) {
    if (!getGeminiApiKey()) {
      throw new Error('NO_GEMINI_KEY');
    }
    report(`Mia (Gemini IA) está lendo seu ${ext === 'pdf' ? 'PDF' : 'print'} do extrato...`);
    return await extractBankStatementWithGemini({ file, isCardBill, fallbackYear, onMeta: reportMeta });
  }

  const text = await readFileAsTextSmart(file);
  reportMeta(extractBankMetaFromText(text));
  return parseTextStatement(text, isCardBill, fallbackYear);
}

/**
 * Abre o seletor de arquivo diretamente pelo chat da Mia
 */
function triggerMiaStatementUpload() {
  const input = document.getElementById('ai-chat-statement-file');
  if (!input) {
    openBankAuditModal();
    return;
  }
  input.value = '';
  input.click();
}

/**
 * Processa o arquivo de extrato enviado diretamente pelo botão da Mia no chat
 */
async function handleChatStatementFileUpload(event) {
  const fileInput = event?.target;
  const file = fileInput?.files?.[0] || null;
  if (!file) return;

  // Garante que o chat da Mia esteja aberto
  if (!isAIChatDrawerOpen) toggleAIChatModal(true);

  const typingIndicator = document.getElementById('ai-chat-typing');
  const typingTextEl = document.getElementById('ai-chat-typing-text');
  const uploadBtn = document.getElementById('btn-chat-upload-statement');
  const defaultTypingText = 'Mia está analisando suas contas...';

  const setTyping = (msg) => {
    if (typingTextEl && msg) typingTextEl.textContent = msg;
    if (typingIndicator) typingIndicator.classList.remove('hidden');
    scrollAIChatToBottom();
  };

  try {
    setBankAuditFile(file);
    const sizeKb = Math.max(1, Math.round(file.size / 1024));
    appendChatMessageToUI('user', `📎 Extrato enviado: ${file.name} (${sizeKb} KB)`);
    scrollAIChatToBottom();

    if (uploadBtn) uploadBtn.disabled = true;
    setTyping(`Lendo "${file.name}" e cruzando com os lançamentos...`);

    const fallbackYear = currentMonth.split('-')[0];
    let extractedMeta = null;
    const items = await parseBankStatementFile(file, {
      isCardBill: false,
      fallbackYear,
      onProgress: setTyping,
      onMeta: (m) => { extractedMeta = m; }
    });

    if (!items || items.length === 0) {
      appendChatMessageToUI(
        'model',
        `Miau! Li o arquivo **${escapeHTML(file.name)}**, mas não encontrei movimentações com valores reconhecíveis.\n\nTente abrir a opção avançada para colar as linhas, ajustar se é **fatura de cartão** ou enviar em **CSV, OFX, Excel, PDF ou Print**:\n\n[action:uploadStatement|📎 Enviar Outro Arquivo] [action:openBankAudit|🏦 Abrir Conferência Avançada]`
      );
      showToast('Não encontrei movimentações com valores nesse arquivo.', 'warning');
      return;
    }

    const ignoreInternal = bankAuditState.ignoreInternal !== false;
    bankAuditState.rawItems = items;
    bankAuditState.sourceName = file.name;
    bankAuditState.monthId = 'auto';
    bankAuditState.scope = 'all';
    bankAuditState.isCardBill = false;
    bankAuditState.bankMeta = extractedMeta;

    const result = reconcileBankStatement(items, 'auto', 'all', file.name, {
      ignoreInternal,
      bankMeta: extractedMeta
    });
    bankAuditState.lastResult = result;
    bankAuditState.lastSummaryText = buildBankAuditPlainSummary(result);
    bankAuditState.selectedMissingIds = new Set(result.missingInSystem.map((i) => i.id));
    bankAuditState.categoryOverrides = {};
    if (result.missingInSystem.length > 0) bankAuditState.activeTab = 'missing';
    else if (result.valueMismatch.length > 0) bankAuditState.activeTab = 'mismatch';
    else if (result.missingInBank.length > 0) bankAuditState.activeTab = 'only_system';
    else if (result.internalItems.length > 0) bankAuditState.activeTab = 'internal';
    else bankAuditState.activeTab = 'matched';

    appendChatMessageToUI('model', buildBankAuditMarkdownSummary(result));
    showToast(`Extrato conferido! ${result.matched.length} de ${result.totalBankItems} lançamento(s) batem com o painel.`, 'success');
  } catch (err) {
    console.error('[Mia Extrato] Erro ao enviar arquivo pelo chat:', err);
    if (err.message === 'NO_GEMINI_KEY') {
      appendChatMessageToUI(
        'model',
        `Para ler arquivos **PDF** ou **Print/Imagem**, preciso da sua chave gratuita do **Google Gemini**.\n\nVocê pode configurar rapidinho abaixo ou enviar um extrato em **CSV, OFX, Excel (.xlsx/.xls) ou TXT**, que eu leio na hora sem precisar de chave!\n\n[action:openGeminiKey|🔑 Configurar Chave Gemini] [action:uploadStatement|📎 Enviar CSV/OFX/Excel]`
      );
      showToast('Configure sua chave Gemini para ler PDF ou Print do extrato!', 'warning');
    } else {
      appendChatMessageToUI(
        'model',
        `Miau! Ocorreu um erro ao ler **${escapeHTML(file.name)}**: *${escapeHTML(err.message || 'formato não reconhecido')}*.\n\nVocê pode tentar outro arquivo ou abrir a conferência avançada para colar o texto:\n\n[action:uploadStatement|📎 Tentar Outro Arquivo] [action:openBankAudit|🏦 Abrir Conferência Avançada]`
      );
      showToast(`Erro ao ler extrato: ${err.message || 'formato não reconhecido'}`, 'error');
    }
  } finally {
    if (typingIndicator) typingIndicator.classList.add('hidden');
    if (typingTextEl) typingTextEl.textContent = defaultTypingText;
    if (uploadBtn) uploadBtn.disabled = false;
    if (fileInput) fileInput.value = '';
    scrollAIChatToBottom();
  }
}

/**
 * Executa a leitura do arquivo/texto e a conferência completa
 */
async function runBankStatementAudit() {
  const monthSel = document.getElementById('bank-audit-month')?.value || currentMonth;
  const scopeSel = document.getElementById('bank-audit-scope')?.value || 'all';
  const isCardBill = !!document.getElementById('bank-audit-is-card-bill')?.checked;
  const ignoreInternalChk = document.getElementById('bank-audit-ignore-internal');
  const ignoreInternal = ignoreInternalChk ? !!ignoreInternalChk.checked : (bankAuditState.ignoreInternal !== false);
  const pastedText = document.getElementById('bank-audit-text')?.value.trim() || '';
  const file = bankAuditState.file;

  if (!file && !pastedText) {
    showToast('Envie um arquivo de extrato ou cole as linhas do extrato primeiro!', 'warning');
    return;
  }

  const fallbackYear = (monthSel && monthSel !== 'auto') ? monthSel.split('-')[0] : currentMonth.split('-')[0];
  let items = [];
  let extractedMeta = null;
  let sourceName = file ? file.name : 'Extrato colado';

  try {
    setBankAuditLoading(true, file ? `Lendo "${file.name}" e cruzando com os lançamentos...` : 'Analisando o extrato colado e cruzando com os lançamentos...');

    if (file) {
      items = await parseBankStatementFile(file, {
        isCardBill,
        fallbackYear,
        onProgress: (msg) => setBankAuditLoading(true, msg),
        onMeta: (m) => { extractedMeta = m; }
      });
    } else {
      extractedMeta = extractBankMetaFromText(pastedText);
      items = parseTextStatement(pastedText, isCardBill, fallbackYear);
      if (items.length === 0 && getGeminiApiKey()) {
        setBankAuditLoading(true, 'Usando a IA Gemini para interpretar o texto do extrato...');
        items = await extractBankStatementWithGemini({
          text: pastedText,
          isCardBill,
          fallbackYear,
          onMeta: (m) => { extractedMeta = m || extractedMeta; }
        });
      }
    }

    setBankAuditLoading(false);

    if (!items || items.length === 0) {
      showToast('Não encontrei movimentações com valores nesse extrato. Verifique o formato ou tente colar as linhas com data, descrição e valor.', 'warning');
      return;
    }

    bankAuditState.rawItems = items;
    bankAuditState.sourceName = sourceName;
    bankAuditState.monthId = monthSel;
    bankAuditState.scope = scopeSel;
    bankAuditState.isCardBill = isCardBill;
    bankAuditState.ignoreInternal = ignoreInternal;
    bankAuditState.bankMeta = extractedMeta;

    const result = reconcileBankStatement(items, monthSel, scopeSel, sourceName, {
      ignoreInternal,
      bankMeta: extractedMeta
    });
    bankAuditState.lastResult = result;
    bankAuditState.lastSummaryText = buildBankAuditPlainSummary(result);
    bankAuditState.selectedMissingIds = new Set(result.missingInSystem.map((i) => i.id));
    bankAuditState.categoryOverrides = {};

    // Seleciona automaticamente a aba mais útil para começar
    if (result.missingInSystem.length > 0) bankAuditState.activeTab = 'missing';
    else if (result.valueMismatch.length > 0) bankAuditState.activeTab = 'mismatch';
    else if (result.missingInBank.length > 0) bankAuditState.activeTab = 'only_system';
    else if (result.internalItems.length > 0) bankAuditState.activeTab = 'internal';
    else bankAuditState.activeTab = 'matched';

    const inputSec = document.getElementById('bank-audit-input-section');
    const resSec = document.getElementById('bank-audit-results-section');
    if (inputSec) inputSec.classList.add('hidden');
    if (resSec) resSec.classList.remove('hidden');

    renderBankAuditResults(result);
    showToast(`Extrato conferido! ${result.matched.length} de ${result.totalBankItems} lançamento(s) batem com o painel.`, 'success');
  } catch (err) {
    setBankAuditLoading(false);
    console.error('[Mia Extrato] Erro ao conferir extrato:', err);
    if (err.message === 'NO_GEMINI_KEY') {
      showToast('Para ler PDF ou Print do extrato, configure sua chave gratuita do Gemini (ícone 🔑 na Mia). CSV, OFX, Excel e texto colado funcionam sem chave!', 'warning');
    } else {
      showToast(`Erro ao ler extrato: ${err.message || 'formato não reconhecido'}`, 'error');
    }
  }
}

function recomputeBankAuditIfOpen() {
  const modal = document.getElementById('modal-bank-audit');
  const resSec = document.getElementById('bank-audit-results-section');
  if (!modal || modal.classList.contains('hidden')) return;
  if (!resSec || resSec.classList.contains('hidden')) return;
  if (!bankAuditState.rawItems || bankAuditState.rawItems.length === 0) return;

  const updated = reconcileBankStatement(
    bankAuditState.rawItems,
    bankAuditState.monthId,
    bankAuditState.scope,
    bankAuditState.sourceName,
    {
      ignoreInternal: bankAuditState.ignoreInternal !== false,
      bankMeta: bankAuditState.bankMeta
    }
  );
  bankAuditState.lastResult = updated;
  bankAuditState.lastSummaryText = buildBankAuditPlainSummary(updated);

  // Se o usuário desmarcou "ignorar internos" enquanto estava na aba internos, volta para a aba mais útil
  if (bankAuditState.activeTab === 'internal' && (!updated.internalItems || updated.internalItems.length === 0)) {
    bankAuditState.activeTab = updated.missingInSystem.length > 0 ? 'missing' : (updated.valueMismatch.length > 0 ? 'mismatch' : 'matched');
  }

  // Mantém selecionados apenas os itens que ainda faltam
  const stillMissingIds = new Set(updated.missingInSystem.map((i) => i.id));
  bankAuditState.selectedMissingIds = new Set(
    Array.from(bankAuditState.selectedMissingIds).filter((id) => stillMissingIds.has(id))
  );
  // Preserva alterações de categoria apenas para itens ainda presentes em Faltam Lançar ou Internos
  const stillInternalIds = new Set((updated.internalItems || []).map((i) => i.id));
  if (bankAuditState.categoryOverrides && typeof bankAuditState.categoryOverrides === 'object') {
    Object.keys(bankAuditState.categoryOverrides).forEach((id) => {
      if (!stillMissingIds.has(id) && !stillInternalIds.has(id)) {
        delete bankAuditState.categoryOverrides[id];
      }
    });
  } else {
    bankAuditState.categoryOverrides = {};
  }

  renderBankAuditResults(updated);
}

function renderBankAuditResults(res) {
  const titleEl = document.getElementById('bank-audit-result-title');
  const subEl = document.getElementById('bank-audit-result-subtitle');
  const kpisEl = document.getElementById('bank-audit-kpis');
  const totalsEl = document.getElementById('bank-audit-totals-bar');
  const bulkEl = document.getElementById('bank-audit-bulk-actions');
  const tabsEl = document.getElementById('bank-audit-tabs');
  const listEl = document.getElementById('bank-audit-items-list');

  if (!kpisEl || !listEl) return;

  const isPerfect = res.missingInSystem.length === 0 && res.valueMismatch.length === 0;
  if (titleEl) {
    titleEl.innerHTML = isPerfect
      ? `<span class="text-emerald-700">✅ Extrato 100% conferido com o painel!</span>`
      : `<span>🐾 Relatório de Conferência (${res.matchRate}% batendo)</span>`;
  }
  if (subEl) {
    const internalNote = (res.internalItems && res.internalItems.length > 0)
      ? ` • ${res.internalItems.length} mov. interna(s) separada(s)`
      : '';
    subEl.textContent = `Fonte: ${res.sourceName} • Período: ${res.monthLabelText} • ${res.totalBankItems} item(ns) reais no banco × ${res.totalSystemTxs} no painel${internalNote}`;
  }

  // KPIs
  kpisEl.innerHTML = `
    <button type="button" onclick="bankAuditSetTab('matched')" class="text-left p-3 rounded-2xl bg-emerald-50 border border-emerald-200 hover:border-emerald-400 transition">
      <span class="text-[10px] font-bold uppercase tracking-wider text-emerald-700 block">✅ Batem certinho</span>
      <p class="text-xl font-extrabold font-display text-emerald-900 mt-0.5">${res.matched.length}</p>
      <span class="text-[10px] text-emerald-700/90">${res.pendingConfirmedCount > 0 ? `${res.pendingConfirmedCount} pendente(s) no painel` : 'Todos confirmados'}</span>
    </button>
    <button type="button" onclick="bankAuditSetTab('missing')" class="text-left p-3 rounded-2xl bg-rose-50 border border-rose-200 hover:border-rose-400 transition">
      <span class="text-[10px] font-bold uppercase tracking-wider text-rose-700 block">🚨 Faltam lançar</span>
      <p class="text-xl font-extrabold font-display text-rose-900 mt-0.5">${res.missingInSystem.length}</p>
      <span class="text-[10px] text-rose-700/90">No banco, fora do painel</span>
    </button>
    <button type="button" onclick="bankAuditSetTab('mismatch')" class="text-left p-3 rounded-2xl bg-amber-50 border border-amber-200 hover:border-amber-400 transition">
      <span class="text-[10px] font-bold uppercase tracking-wider text-amber-800 block">⚠️ Valor diferente</span>
      <p class="text-xl font-extrabold font-display text-amber-900 mt-0.5">${res.valueMismatch.length}</p>
      <span class="text-[10px] text-amber-800/90">Mesma conta, outro valor</span>
    </button>
    <button type="button" onclick="bankAuditSetTab('only_system')" class="text-left p-3 rounded-2xl bg-slate-100 border border-slate-200 hover:border-slate-400 transition">
      <span class="text-[10px] font-bold uppercase tracking-wider text-slate-600 block">📌 Só no sistema</span>
      <p class="text-xl font-extrabold font-display text-slate-900 mt-0.5">${res.missingInBank.length}</p>
      <span class="text-[10px] text-slate-500">Não constam neste extrato</span>
    </button>
  `;

  // Barra de Totais (Banco vs Sistema) + nota opcional de saldo do PDF / movimentações internas
  if (totalsEl) {
    const diffSaidas = Math.round((res.bankSaidas - res.sysSaidas) * 100) / 100;
    const diffEntradas = Math.round((res.bankEntradas - res.sysEntradas) * 100) / 100;
    const meta = res.bankMeta;
    const metaParts = [];
    if (meta?.banco) metaParts.push(`<strong>${escapeHTML(meta.banco)}</strong>`);
    if (meta?.saldoInicial !== null && meta?.saldoInicial !== undefined) metaParts.push(`Saldo inicial: <strong>${formatBRL(meta.saldoInicial)}</strong>`);
    if (meta?.saldoFinal !== null && meta?.saldoFinal !== undefined) metaParts.push(`Saldo final: <strong>${formatBRL(meta.saldoFinal)}</strong>`);
    if (res.internalItems && res.internalItems.length > 0) {
      metaParts.push(`<button type="button" onclick="bankAuditSetTab('internal')" class="underline font-bold text-indigo-700 hover:text-indigo-900">🔁 ${res.internalItems.length} mov. interna(s) separada(s) fora dos totais reais</button>`);
    } else if (!res.ignoreInternalApplied && res.internalDetectedCount > 0) {
      metaParts.push(`<span class="text-amber-700 font-semibold">ℹ️ ${res.internalDetectedCount} mov. interna(s) incluída(s) nos totais</span>`);
    }

    totalsEl.innerHTML = `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div class="flex items-center justify-between gap-2 bg-white p-2.5 rounded-xl border border-slate-200/80">
          <div>
            <p class="text-[10px] font-bold uppercase text-slate-400">Saídas / Despesas</p>
            <p class="text-xs text-slate-700 mt-0.5">Banco: <strong class="text-rose-700">${formatBRL(res.bankSaidas)}</strong> • Painel: <strong class="text-slate-900">${formatBRL(res.sysSaidas)}</strong></p>
          </div>
          <span class="px-2 py-0.5 rounded-lg text-[10px] font-bold ${Math.abs(diffSaidas) <= 0.02 ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'}">
            ${Math.abs(diffSaidas) <= 0.02 ? 'Bate!' : `Dif: ${diffSaidas > 0 ? '+' : ''}${formatBRL(diffSaidas)}`}
          </span>
        </div>
        <div class="flex items-center justify-between gap-2 bg-white p-2.5 rounded-xl border border-slate-200/80">
          <div>
            <p class="text-[10px] font-bold uppercase text-slate-400">Entradas / Receitas</p>
            <p class="text-xs text-slate-700 mt-0.5">Banco: <strong class="text-emerald-700">${formatBRL(res.bankEntradas)}</strong> • Painel: <strong class="text-slate-900">${formatBRL(res.sysEntradas)}</strong></p>
          </div>
          <span class="px-2 py-0.5 rounded-lg text-[10px] font-bold ${Math.abs(diffEntradas) <= 0.02 ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'}">
            ${Math.abs(diffEntradas) <= 0.02 ? 'Bate!' : `Dif: ${diffEntradas > 0 ? '+' : ''}${formatBRL(diffEntradas)}`}
          </span>
        </div>
      </div>
      ${metaParts.length > 0 ? `<div class="mt-2 pt-2 border-t border-slate-200/70 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-600">${metaParts.join('<span class="text-slate-300">•</span>')}</div>` : ''}
    `;
  }

  // Ações rápidas em lote
  if (bulkEl) {
    const selectedCount = bankAuditState.selectedMissingIds.size;
    if (res.pendingConfirmedCount > 0 || res.missingInSystem.length > 0) {
      bulkEl.classList.remove('hidden');
      let btns = '';
      if (res.pendingConfirmedCount > 0) {
        btns += `
          <button type="button" onclick="bankAuditMarkAllMatchedPaid()" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs active:scale-95 transition flex items-center gap-1.5">
            <i class="fa-solid fa-check-double"></i>
            <span>Confirmar ${res.pendingConfirmedCount} pendente(s) como Pago</span>
          </button>
        `;
      }
      if (res.missingInSystem.length > 0) {
        btns += `
          <button type="button" onclick="bankAuditImportSelected()" ${selectedCount === 0 ? 'disabled' : ''} class="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-bold shadow-xs active:scale-95 transition flex items-center gap-1.5">
            <i class="fa-solid fa-file-import"></i>
            <span>Lançar ${selectedCount} faltante(s) selecionados</span>
          </button>
        `;
      }
      bulkEl.innerHTML = `
        <span class="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
          <i class="fa-solid fa-wand-magic-sparkles text-emerald-600"></i>
          <span>Ações rápidas da Mia:</span>
        </span>
        <div class="flex flex-wrap items-center gap-2">${btns}</div>
      `;
    } else {
      bulkEl.classList.add('hidden');
    }
  }

  // Abas
  const internalCount = (res.internalItems || []).length;
  const tabsDef = [
    { id: 'missing', label: `🚨 Faltam Lançar (${res.missingInSystem.length})` },
    { id: 'mismatch', label: `⚠️ Divergências (${res.valueMismatch.length})` },
    { id: 'only_system', label: `📌 Só no Sistema (${res.missingInBank.length})` },
    { id: 'matched', label: `✅ Conferidos (${res.matched.length})` }
  ];
  if (internalCount > 0) {
    tabsDef.push({ id: 'internal', label: `🔁 Internos (${internalCount})` });
  }
  if (tabsEl) {
    tabsEl.innerHTML = tabsDef.map((t) => {
      const active = bankAuditState.activeTab === t.id;
      return `<button type="button" onclick="bankAuditSetTab('${t.id}')" class="whitespace-nowrap px-3 py-1.5 rounded-xl font-bold transition border ${
        active
          ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
      }">${t.label}</button>`;
    }).join('');
  }

  // Lista detalhada conforme aba ativa
  const activeTab = bankAuditState.activeTab;

  if (activeTab === 'missing') {
    if (res.missingInSystem.length === 0) {
      listEl.innerHTML = `
        <div class="p-6 text-center rounded-2xl bg-emerald-50/70 border border-emerald-200 text-xs text-emerald-900 space-y-1">
          <p class="font-bold text-sm">🎉 Tudo do extrato já está lançado!</p>
          <p class="text-emerald-700">Nenhum item do banco ficou de fora do painel.</p>
        </div>
      `;
      return;
    }

    const allSelected = res.missingInSystem.every((i) => bankAuditState.selectedMissingIds.has(i.id));
    const selectedCount = bankAuditState.selectedMissingIds.size;
    const bulkCatOptions = buildBankAuditCategoryOptionsHtml('');
    const headerBar = `
      <div class="flex flex-wrap items-center justify-between gap-2 px-2 py-1.5 text-[11px] text-slate-600">
        <label class="inline-flex items-center gap-2 cursor-pointer font-semibold">
          <input type="checkbox" ${allSelected ? 'checked' : ''} onchange="bankAuditToggleSelectAllMissing(this.checked)" class="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300">
          <span>Selecionar todos os ${res.missingInSystem.length} itens faltantes</span>
        </label>
        <div class="flex flex-wrap items-center gap-2">
          <div class="flex items-center gap-1.5">
            <span class="text-slate-500 font-medium hidden sm:inline">Categoria em lote:</span>
            <select aria-label="Alterar categoria dos itens selecionados" ${selectedCount === 0 ? 'disabled' : ''} onchange="bankAuditApplyBulkCategory(this.value)" class="py-1 px-2 text-[11px] font-semibold bg-white border border-slate-200 rounded-lg text-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none disabled:opacity-50 max-w-[185px]">
              <option value="">🏷️ Aplicar nos selecionados...</option>
              ${bulkCatOptions}
            </select>
          </div>
          <span class="text-slate-400">Entram como ✅ Pago/Recebido</span>
        </div>
      </div>
    `;

    listEl.innerHTML = headerBar + res.missingInSystem.map((item) => {
      const checked = bankAuditState.selectedMissingIds.has(item.id);
      const isRec = item.tipo === 'receita';
      const chosenCategory = getBankAuditItemCategory(item);
      const catOptionsHtml = buildBankAuditCategoryOptionsHtml(chosenCategory);
      const hasOverride = !!(bankAuditState.categoryOverrides && bankAuditState.categoryOverrides[item.id]);
      return `
        <div class="p-3 rounded-2xl bg-white border border-rose-200/80 hover:border-rose-300 transition flex items-start sm:items-center justify-between gap-3">
          <div class="flex items-start gap-2.5 min-w-0 flex-1">
            <input type="checkbox" ${checked ? 'checked' : ''} onchange="bankAuditToggleSelectMissing('${escapeHTML(item.id)}', this.checked)" class="mt-1 w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300 shrink-0 cursor-pointer">
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="text-xs font-bold text-slate-900 break-words">${escapeHTML(item.descricao)}</span>
                <span class="px-1.5 py-0.5 rounded-md text-[10px] font-bold ${isRec ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}">
                  ${isRec ? 'Receita' : 'Despesa'}
                </span>
              </div>
              <div class="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[11px] text-slate-500 mt-1">
                ${item.data ? `<span>📅 ${formatDateBr(item.data)}</span>` : ''}
                <label class="inline-flex items-center gap-1 min-w-0">
                  <span class="sr-only">Categoria</span>
                  <select aria-label="Categoria de ${escapeHTML(item.descricao)}" onchange="bankAuditSetItemCategory('${escapeHTML(item.id)}', this.value, this)" class="py-0.5 px-2 text-[11px] font-semibold bg-slate-50 hover:bg-white focus:bg-white border ${hasOverride ? 'border-indigo-400 text-indigo-800 bg-indigo-50/50' : 'border-slate-200 text-slate-700'} rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none max-w-[200px] cursor-pointer">
                    ${catOptionsHtml}
                  </select>
                </label>
                <span class="text-slate-400">(${escapeHTML(item.suggestedResponsavel)})</span>
              </div>
            </div>
          </div>
          <div class="flex flex-col sm:flex-row items-end sm:items-center gap-2 shrink-0">
            <span class="text-sm font-extrabold ${isRec ? 'text-emerald-700' : 'text-rose-700'}">${isRec ? '+' : '-'}${formatBRL(item.valor)}</span>
            <button type="button" onclick="bankAuditLaunchSingle('${escapeHTML(item.id)}')" class="px-2.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold active:scale-95 transition whitespace-nowrap flex items-center gap-1">
              <i class="fa-solid fa-plus text-[10px]"></i>
              <span>Lançar</span>
            </button>
          </div>
        </div>
      `;
    }).join('');
    return;
  }

  if (activeTab === 'mismatch') {
    if (res.valueMismatch.length === 0) {
      listEl.innerHTML = `
        <div class="p-6 text-center rounded-2xl bg-emerald-50/70 border border-emerald-200 text-xs text-emerald-900">
          <p class="font-bold text-sm">✅ Nenhuma divergência de valor detectada!</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = res.valueMismatch.map((m) => {
      const diffSign = m.diff > 0 ? '+' : '';
      return `
        <div class="p-3.5 rounded-2xl bg-amber-50/60 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="min-w-0 space-y-1">
            <p class="text-xs font-bold text-slate-900">
              🏦 Banco: <span class="text-amber-900">${escapeHTML(m.bankItem.descricao)}</span>
            </p>
            <p class="text-xs text-slate-700">
              📋 Painel: <strong>${escapeHTML(m.sysTx.descricao)}</strong> (${escapeHTML(m.sysTx.categoria)})
            </p>
            <div class="flex flex-wrap items-center gap-2 text-[11px] pt-0.5">
              <span class="px-2 py-0.5 rounded-lg bg-white border border-amber-200 font-bold text-slate-800">Banco: ${formatBRL(m.bankItem.valor)}</span>
              <span class="px-2 py-0.5 rounded-lg bg-white border border-slate-200 font-bold text-slate-700">Painel: ${formatBRL(m.sysTx.valor)}</span>
              <span class="px-2 py-0.5 rounded-lg bg-amber-200/80 text-amber-950 font-extrabold">Dif: ${diffSign}${formatBRL(m.diff)}</span>
            </div>
          </div>
          <button type="button" onclick="bankAuditEditSystemTx('${escapeHTML(m.sysTx.id)}')" class="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold active:scale-95 transition shrink-0 flex items-center justify-center gap-1.5">
            <i class="fa-solid fa-pen text-[10px]"></i>
            <span>Ajustar no Painel</span>
          </button>
        </div>
      `;
    }).join('');
    return;
  }

  if (activeTab === 'only_system') {
    if (res.missingInBank.length === 0) {
      listEl.innerHTML = `
        <div class="p-6 text-center rounded-2xl bg-emerald-50/70 border border-emerald-200 text-xs text-emerald-900">
          <p class="font-bold text-sm">✅ Todos os lançamentos do painel apareceram no extrato!</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = `
      <p class="text-[11px] text-slate-500 px-1">
        Estes lançamentos estão no painel mas não constam neste extrato (podem ter sido pagos em outro banco/cartão, ou ainda estão pendentes).
      </p>
    ` + res.missingInBank.map((tx) => {
      const isPaid = tx.status === 'pago' || tx.status === 'recebido';
      const isRec = tx.tipo === 'receita';
      return `
        <div class="p-3 rounded-2xl bg-white border border-slate-200 flex items-center justify-between gap-3">
          <div class="min-w-0 flex-1">
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="text-xs font-bold text-slate-900 truncate">${escapeHTML(tx.descricao)}</span>
              <span class="px-1.5 py-0.5 rounded-md text-[10px] font-bold ${isPaid ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'}">
                ${isPaid ? '✅ Pago/Recebido' : '⏳ Pendente'}
              </span>
            </div>
            <p class="text-[11px] text-slate-500 mt-0.5">
              📅 ${formatDateBr(getTransactionDueDate(tx))} • ${escapeHTML(tx.categoria)} • ${escapeHTML(tx.responsavel || 'Casa')}
            </p>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <span class="text-sm font-extrabold ${isRec ? 'text-emerald-700' : 'text-slate-800'}">${isRec ? '+' : '-'}${formatBRL(tx.valor)}</span>
            <button type="button" onclick="bankAuditEditSystemTx('${escapeHTML(tx.id)}')" class="w-8 h-8 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-600 hover:text-indigo-700 flex items-center justify-center transition" title="Editar lançamento">
              <i class="fa-solid fa-pen text-xs"></i>
            </button>
          </div>
        </div>
      `;
    }).join('');
    return;
  }

  if (activeTab === 'internal') {
    const internalList = res.internalItems || [];
    if (internalList.length === 0) {
      listEl.innerHTML = `
        <div class="p-6 text-center rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
          Nenhuma movimentação interna separada nesta conferência.
        </div>
      `;
      return;
    }

    const badgeClass = (reason) => {
      if (reason === 'reembolso_pareado') return 'bg-sky-100 text-sky-800';
      if (reason === 'cofrinho') return 'bg-violet-100 text-violet-800';
      if (reason === 'transferencia_interna') return 'bg-indigo-100 text-indigo-800';
      if (reason === 'rendimento') return 'bg-emerald-100 text-emerald-800';
      return 'bg-slate-100 text-slate-700';
    };

    listEl.innerHTML = `
      <p class="text-[11px] text-slate-500 px-1">
        A Mia separou estas movimentações para não inflar seus totais reais (giros de Cofrinho, reembolsos pareados, rendimentos de centavos e Pix entre o casal). Se quiser registrar alguma, clique em <strong>Lançar</strong>.
      </p>
    ` + internalList.map((item) => {
      const isRec = item.tipo === 'receita';
      const chosenCategory = getBankAuditItemCategory(item);
      const catOptionsHtml = buildBankAuditCategoryOptionsHtml(chosenCategory);
      const hasOverride = !!(bankAuditState.categoryOverrides && bankAuditState.categoryOverrides[item.id]);
      return `
        <div class="p-3 rounded-2xl bg-slate-50/80 border border-slate-200 flex items-start sm:items-center justify-between gap-3">
          <div class="min-w-0 flex-1">
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="text-xs font-bold text-slate-800 break-words">${escapeHTML(item.descricao)}</span>
              <span class="px-1.5 py-0.5 rounded-md text-[10px] font-bold ${badgeClass(item.internalReason)}">
                ${escapeHTML(item.internalLabel || 'Interno')}
              </span>
            </div>
            <div class="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[11px] text-slate-500 mt-1">
              ${item.data ? `<span>📅 ${formatDateBr(item.data)}</span>` : ''}${item.opId ? `<span>• ID ${escapeHTML(item.opId)}</span>` : ''}
              <label class="inline-flex items-center gap-1 min-w-0">
                <span class="sr-only">Categoria</span>
                <select aria-label="Categoria de ${escapeHTML(item.descricao)}" onchange="bankAuditSetItemCategory('${escapeHTML(item.id)}', this.value, this)" class="py-0.5 px-2 text-[11px] font-semibold bg-white border ${hasOverride ? 'border-indigo-400 text-indigo-800 bg-indigo-50/50' : 'border-slate-200 text-slate-700'} rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none max-w-[200px] cursor-pointer">
                  ${catOptionsHtml}
                </select>
              </label>
            </div>
          </div>
          <div class="flex flex-col sm:flex-row items-end sm:items-center gap-2 shrink-0">
            <span class="text-sm font-extrabold ${isRec ? 'text-emerald-700' : 'text-slate-700'}">${isRec ? '+' : '-'}${formatBRL(item.valor)}</span>
            <button type="button" onclick="bankAuditLaunchSingle('${escapeHTML(item.id)}')" class="px-2.5 py-1.5 rounded-xl bg-white hover:bg-indigo-50 text-indigo-700 border border-indigo-200 text-[11px] font-bold active:scale-95 transition whitespace-nowrap flex items-center gap-1">
              <i class="fa-solid fa-plus text-[10px]"></i>
              <span>Lançar</span>
            </button>
          </div>
        </div>
      `;
    }).join('');
    return;
  }

  // Aba: Conferidos (matched)
  if (res.matched.length === 0) {
    listEl.innerHTML = `
      <div class="p-6 text-center rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
        Nenhum item conferido ainda. Verifique a aba <strong>Faltam Lançar</strong> ou o mês selecionado.
      </div>
    `;
    return;
  }

  listEl.innerHTML = res.matched.map((m) => {
    const isRec = m.bankItem.tipo === 'receita';
    return `
      <div class="p-3 rounded-2xl bg-emerald-50/40 border border-emerald-200/80 flex items-center justify-between gap-3">
        <div class="min-w-0 flex-1">
          <div class="flex items-center gap-1.5 flex-wrap">
            <span class="text-xs font-bold text-slate-900 break-words">${escapeHTML(m.sysTx.descricao)}</span>
            ${m.isPendingInSystem
              ? `<span class="px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-amber-100 text-amber-800">⏳ Pendente no painel</span>`
              : `<span class="px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-emerald-100 text-emerald-700">✅ Pago &amp; Conferido</span>`
            }
          </div>
          <p class="text-[11px] text-slate-500 mt-0.5">
            🏦 Extrato: ${escapeHTML(m.bankItem.descricao)}${m.bankItem.data ? ` (${formatDateBr(m.bankItem.data)})` : ''}
          </p>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <span class="text-sm font-extrabold ${isRec ? 'text-emerald-700' : 'text-slate-800'}">${formatBRL(m.bankItem.valor)}</span>
          ${m.isPendingInSystem ? `
            <button type="button" onclick="bankAuditMarkSinglePaid('${escapeHTML(m.sysTx.id)}')" class="px-2.5 py-1 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold active:scale-95 transition whitespace-nowrap">
              Confirmar Pago
            </button>
          ` : ''}
        </div>
      </div>
    `;
  }).join('');
}

function bankAuditSetTab(tab) {
  bankAuditState.activeTab = tab;
  if (bankAuditState.lastResult) renderBankAuditResults(bankAuditState.lastResult);
}

function bankAuditToggleSelectMissing(itemId, checked) {
  if (checked) bankAuditState.selectedMissingIds.add(itemId);
  else bankAuditState.selectedMissingIds.delete(itemId);
  if (bankAuditState.lastResult) renderBankAuditResults(bankAuditState.lastResult);
}

function bankAuditToggleSelectAllMissing(checked) {
  if (!bankAuditState.lastResult) return;
  if (checked) {
    bankAuditState.selectedMissingIds = new Set(bankAuditState.lastResult.missingInSystem.map((i) => i.id));
  } else {
    bankAuditState.selectedMissingIds.clear();
  }
  renderBankAuditResults(bankAuditState.lastResult);
}

function getBankAuditItemCategory(item) {
  if (!item) return 'Outros';
  const override = bankAuditState.categoryOverrides && bankAuditState.categoryOverrides[item.id];
  if (override) return override;
  if (item.suggestedCategory) return item.suggestedCategory;
  if (typeof guessCategoryAndRespForBankItem === 'function') {
    return guessCategoryAndRespForBankItem(item.descricao, item.tipo).categoria || 'Outros';
  }
  return 'Outros';
}

function buildBankAuditCategoryOptionsHtml(selectedCategory) {
  const cats = (typeof getAllCategories === 'function' ? getAllCategories() : []) || [];
  const selectedClean = String(selectedCategory || '').trim();
  const hasMatch = selectedClean && cats.some((c) => c.name.trim().toLowerCase() === selectedClean.toLowerCase());
  let html = cats.map((c) => {
    const isSel = selectedClean && c.name.trim().toLowerCase() === selectedClean.toLowerCase();
    return `<option value="${escapeHTML(c.name)}" ${isSel ? 'selected' : ''}>${escapeHTML(c.icon || '🏷️')} ${escapeHTML(c.name)}</option>`;
  }).join('');
  if (selectedClean && !hasMatch) {
    html += `<option value="${escapeHTML(selectedClean)}" selected>🏷️ ${escapeHTML(selectedClean)}</option>`;
  }
  return html;
}

function bankAuditSetItemCategory(itemId, category, selectEl = null) {
  if (!itemId || !category) return;
  if (!bankAuditState.categoryOverrides || typeof bankAuditState.categoryOverrides !== 'object') {
    bankAuditState.categoryOverrides = {};
  }
  bankAuditState.categoryOverrides[itemId] = category;
  if (selectEl && selectEl.classList) {
    selectEl.classList.remove('border-slate-200', 'text-slate-700');
    selectEl.classList.add('border-indigo-400', 'text-indigo-800', 'bg-indigo-50/50');
  }
}

function bankAuditApplyBulkCategory(category) {
  if (!category || !bankAuditState.lastResult) return;
  const selectedIds = Array.from(bankAuditState.selectedMissingIds || []);
  if (selectedIds.length === 0) {
    showToast('Selecione pelo menos um item faltante para alterar a categoria!', 'warning');
    return;
  }
  if (!bankAuditState.categoryOverrides || typeof bankAuditState.categoryOverrides !== 'object') {
    bankAuditState.categoryOverrides = {};
  }
  selectedIds.forEach((id) => {
    bankAuditState.categoryOverrides[id] = category;
  });
  renderBankAuditResults(bankAuditState.lastResult);
  showToast(`Categoria "${category}" aplicada a ${selectedIds.length} item(ns) selecionado(s)! 🏷️`, 'success');
}

function bankAuditLaunchSingle(itemId) {
  const res = bankAuditState.lastResult;
  if (!res) return;
  const item = (res.missingInSystem || []).find((i) => i.id === itemId)
    || (res.internalItems || []).find((i) => i.id === itemId);
  if (!item) return;

  const targetMonth = item.mes || (bankAuditState.monthId !== 'auto' ? bankAuditState.monthId : currentMonth);
  const targetPayment = (bankAuditState.scope && bankAuditState.scope !== 'all' && bankAuditState.scope !== 'conta')
    ? bankAuditState.scope
    : 'pix';

  openTransactionModal(item.tipo, null, {
    tipo: item.tipo,
    valor: item.valor,
    descricao: item.descricao,
    categoria: getBankAuditItemCategory(item),
    responsavel: item.suggestedResponsavel || 'Casa',
    formaPagamento: targetPayment,
    mes: targetMonth,
    data: item.data || buildDateForMonth(targetMonth, 10),
    status: 'pago'
  });
}

function bankAuditImportSelected() {
  const res = bankAuditState.lastResult;
  if (!res) return;
  const toImport = res.missingInSystem.filter((i) => bankAuditState.selectedMissingIds.has(i.id));
  if (toImport.length === 0) {
    showToast('Selecione pelo menos um item faltante para lançar!', 'warning');
    return;
  }

  const targetPayment = (bankAuditState.scope && bankAuditState.scope !== 'all' && bankAuditState.scope !== 'conta')
    ? bankAuditState.scope
    : 'pix';
  const baseTs = Date.now();

  toImport.forEach((item, idx) => {
    const targetMonth = item.mes || (bankAuditState.monthId !== 'auto' ? bankAuditState.monthId : currentMonth);
    const dueDate = item.data || buildDateForMonth(targetMonth, 10);
    dbState.transactions.push({
      id: `tx_bank_${baseTs}_${idx + 1}`,
      tipo: item.tipo,
      status: 'pago',
      valor: item.valor,
      mes: targetMonth,
      data: dueDate,
      dataVencimento: dueDate,
      descricao: item.descricao,
      categoria: getBankAuditItemCategory(item),
      responsavel: item.suggestedResponsavel || 'Casa',
      formaPagamento: targetPayment,
      lancadoPor: currentUser,
      parcelasTotal: 1,
      parcelaAtual: 1,
      recorrente: false
    });
  });

  ensureMonthsSetup();
  initMonthsSelector();
  saveDatabase(currentUser);
  showToast(`${toImport.length} lançamento(s) do extrato importado(s) e conferido(s)! 🎉`, 'success');
}

function bankAuditMarkSinglePaid(txId) {
  const tx = (dbState?.transactions || []).find((t) => t.id === txId);
  if (!tx) return;
  tx.status = 'pago';
  saveDatabase(currentUser);
  showToast(`"${tx.descricao}" confirmado como pago! ✅`, 'success');
}

function bankAuditMarkAllMatchedPaid() {
  const res = bankAuditState.lastResult;
  if (!res) return;
  let count = 0;
  res.matched.forEach((m) => {
    if (m.isPendingInSystem) {
      const tx = (dbState?.transactions || []).find((t) => t.id === m.sysTx.id);
      if (tx && tx.status !== 'pago') {
        tx.status = 'pago';
        count++;
      }
    }
  });
  if (count > 0) {
    saveDatabase(currentUser);
    showToast(`${count} lançamento(s) confirmado(s) como pago(s) conforme o extrato! ✅`, 'success');
  }
}

function bankAuditEditSystemTx(txId) {
  openTransactionModal(null, txId);
}

function buildBankAuditPlainSummary(res) {
  if (!res) return '';
  const missingPreview = res.missingInSystem.slice(0, 8)
    .map((i) => `  - ${i.descricao}: ${formatBRL(i.valor)} (${i.tipo}${i.data ? `, ${formatDateBr(i.data)}` : ''})`)
    .join('\n');
  const mismatchPreview = res.valueMismatch.slice(0, 5)
    .map((m) => `  - ${m.sysTx.descricao}: Banco ${formatBRL(m.bankItem.valor)} vs Painel ${formatBRL(m.sysTx.valor)}`)
    .join('\n');
  const internalCount = (res.internalItems || []).length;
  const metaLine = (res.bankMeta && (res.bankMeta.saldoInicial !== null || res.bankMeta.saldoFinal !== null))
    ? `Saldos do extrato${res.bankMeta.banco ? ` (${res.bankMeta.banco})` : ''}: Inicial ${res.bankMeta.saldoInicial !== null && res.bankMeta.saldoInicial !== undefined ? formatBRL(res.bankMeta.saldoInicial) : '-'} | Final ${res.bankMeta.saldoFinal !== null && res.bankMeta.saldoFinal !== undefined ? formatBRL(res.bankMeta.saldoFinal) : '-'}`
    : '';

  return [
    `Fonte: ${res.sourceName} | Período: ${res.monthLabelText}`,
    metaLine,
    `Total no banco (reais): ${res.totalBankItems} itens (Entradas ${formatBRL(res.bankEntradas)}, Saídas ${formatBRL(res.bankSaidas)})`,
    internalCount > 0 ? `Movimentações internas separadas (fora dos totais): ${internalCount}` : '',
    `Total no painel: ${res.totalSystemTxs} itens (Entradas ${formatBRL(res.sysEntradas)}, Saídas ${formatBRL(res.sysSaidas)})`,
    `Conferidos: ${res.matched.length} (${res.matchRate}%, sendo ${res.pendingConfirmedCount} ainda marcados como pendentes no painel)`,
    `Divergências de valor: ${res.valueMismatch.length}`,
    mismatchPreview ? mismatchPreview : '',
    `Faltam lançar no painel: ${res.missingInSystem.length}`,
    missingPreview ? missingPreview : '',
    `Só no sistema (não apareceram no extrato): ${res.missingInBank.length}`
  ].filter(Boolean).join('\n');
}

function buildBankAuditMarkdownSummary(res) {
  if (!res) return '';
  const missingLines = res.missingInSystem.slice(0, 5)
    .map((i) => `&bull; **${escapeHTML(i.descricao)}**: ${formatBRL(i.valor)} (${i.tipo === 'receita' ? 'Receita' : 'Despesa'})`)
    .join('\n') + (res.missingInSystem.length > 5 ? `\n&bull; *...e mais ${res.missingInSystem.length - 5} item(ns).*` : '');

  const mismatchLines = res.valueMismatch.slice(0, 4)
    .map((m) => `&bull; **${escapeHTML(m.sysTx.descricao)}**: Banco **${formatBRL(m.bankItem.valor)}** × Painel **${formatBRL(m.sysTx.valor)}**`)
    .join('\n');

  const internalCount = (res.internalItems || []).length;
  const internalLine = internalCount > 0
    ? `\n* **🔁 Mov. internas separadas:** **${internalCount}** *(cofrinho, reembolsos pareados, rendimentos e Pix entre o casal fora dos totais reais)*`
    : '';

  const meta = res.bankMeta;
  const metaLine = (meta && (meta.saldoInicial !== null || meta.saldoFinal !== null))
    ? `\n* **Saldo no PDF${meta.banco ? ` (${escapeHTML(meta.banco)})` : ''}:** Inicial **${meta.saldoInicial !== null && meta.saldoInicial !== undefined ? formatBRL(meta.saldoInicial) : '-'}** → Final **${meta.saldoFinal !== null && meta.saldoFinal !== undefined ? formatBRL(meta.saldoFinal) : '-'}**`
    : '';

  return `
**Miau! Conferi o extrato (${escapeHTML(res.sourceName)}) — ${escapeHTML(res.monthLabelText)}!** 🏦🐾

* **✅ Batem certinho:** **${res.matched.length}** de ${res.totalBankItems} (${res.matchRate}%)${res.pendingConfirmedCount > 0 ? ` — *${res.pendingConfirmedCount} ainda estava(m) pendente(s) no painel!*` : ''}
* **🚨 Faltam lançar no painel:** **${res.missingInSystem.length}**
${missingLines ? missingLines + '\n' : ''}* **⚠️ Divergências de valor:** **${res.valueMismatch.length}**
${mismatchLines ? mismatchLines + '\n' : ''}* **📌 Só no sistema (fora deste extrato):** **${res.missingInBank.length}**${internalLine}
* **Resumo Saídas:** Banco **${formatBRL(res.bankSaidas)}** × Painel **${formatBRL(res.sysSaidas)}**${metaLine}

[action:openBankAudit|🔍 Abrir Detalhes e Lançar Faltantes] [action:openExtrato|📋 Ver Extrato do Painel]
  `.trim();
}

function sendBankAuditSummaryToChat() {
  if (!bankAuditState.lastResult) return;
  const md = buildBankAuditMarkdownSummary(bankAuditState.lastResult);
  closeBankAuditModal();
  toggleAIChatModal(true);
  appendChatMessageToUI('model', md);
  scrollAIChatToBottom();
}

function runQuickBankAuditFromChatText(pastedText) {
  const fallbackYear = currentMonth.split('-')[0];
  const extractedMeta = extractBankMetaFromText(pastedText);
  const items = parseTextStatement(pastedText, false, fallbackYear);
  if (!items || items.length === 0) {
    return `Não consegui identificar valores claros nesse texto. Clique abaixo para abrir a conferência de extrato e enviar o arquivo (CSV, OFX, Excel, PDF ou Print) ou colar as linhas:\n\n[action:openBankAudit|🏦 Conferir Extrato Bancário]`;
  }

  const ignoreInternal = bankAuditState.ignoreInternal !== false;
  bankAuditState.rawItems = items;
  bankAuditState.sourceName = 'Extrato colado no chat';
  bankAuditState.monthId = 'auto';
  bankAuditState.scope = 'all';
  bankAuditState.isCardBill = false;
  bankAuditState.bankMeta = extractedMeta;

  const result = reconcileBankStatement(items, 'auto', 'all', 'Extrato colado no chat', {
    ignoreInternal,
    bankMeta: extractedMeta
  });
  bankAuditState.lastResult = result;
  bankAuditState.lastSummaryText = buildBankAuditPlainSummary(result);
  bankAuditState.selectedMissingIds = new Set(result.missingInSystem.map((i) => i.id));
  bankAuditState.categoryOverrides = {};
  bankAuditState.activeTab = result.missingInSystem.length > 0
    ? 'missing'
    : (result.valueMismatch.length > 0 ? 'mismatch' : (result.internalItems.length > 0 ? 'internal' : 'matched'));

  return buildBankAuditMarkdownSummary(result);
}
