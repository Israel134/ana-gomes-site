import React, { useState, useEffect, useMemo } from 'react';
import {
  Sparkles, Calendar, Clock, Phone, Instagram, MapPin, Menu, X, Sun, Moon,
  LogIn, LogOut, LayoutDashboard, DollarSign, Package, Users, FileDown,
  Bell, Plus, Trash2, Edit2, CheckCircle, AlertTriangle, Gift, Search,
  MessageCircle, ChevronLeft, ChevronRight, Star, Camera, Heart, Scissors,
  Award, TrendingUp, TrendingDown, Printer, Shield, Mail, Eye, EyeOff,
  Check, ArrowRight, ZoomIn, UserPlus, RefreshCw, ExternalLink, Palette,
  Layout, Image as ImageIcon, Type, RotateCcw, Upload, Save
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';

// ============================================================================
// CONSTANTES E DADOS OFICIAIS DO ESTÚDIO
// ============================================================================
const STUDIO_INFO = {
  name: 'Ana Gomes – Makeup & Hair',
  location: 'Bairro Coroado – Manaus, AM',
  phoneDisplay: '(92) 99365-5263',
  phoneRaw: '5592993655263',
  whatsappLink: 'https://wa.me/message/EG2BHZN2BNP3G1',
  instagramLink: 'https://www.instagram.com/anagomesmaquiadora?cnvx=ajIzb2YxcjRhc3Fl',
  heroPhrase: 'Realçando a sua beleza única, eternizando os seus melhores momentos.',
};

const COLOR_PRESETS = [
  { name: 'Rose Gold Clássico', primary: '#C68B72', bgLight: '#FDF9F6', cardLight: '#FFFFFF', textLight: '#3D281E' },
  { name: 'Dourado Imperial', primary: '#B89047', bgLight: '#FCFBF7', cardLight: '#FFFFFF', textLight: '#2E261A' },
  { name: 'Nude Minimalista', primary: '#A38B7D', bgLight: '#F9F6F2', cardLight: '#FFFFFF', textLight: '#362D28' },
  { name: 'Rosé Moderno', primary: '#C77A87', bgLight: '#FDF7F8', cardLight: '#FFFFFF', textLight: '#3D2429' },
];

const DEFAULT_SITE_CONFIG = {
  info: {
    name: 'Ana Gomes',
    subtitle: 'MAKEUP & HAIR',
    fullName: 'Ana Gomes – Makeup & Hair',
    heroPhrase: 'Realçando a sua beleza única, eternizando os seus melhores momentos.',
    heroSummary: 'Maquiagem social e artística, penteados exclusivos, escovas, ensaios fotográficos, Book com Fotos e Book Love no Bairro Coroado – Manaus, AM.',
    location: 'Bairro Coroado – Manaus, AM',
    phoneDisplay: '(92) 99365-5263',
    phoneRaw: '5592993655263',
    whatsappLink: 'https://wa.me/message/EG2BHZN2BNP3G1',
    instagramLink: 'https://www.instagram.com/anagomesmaquiadora?cnvx=ajIzb2YxcjRhc3Fl',
    openingHours: 'Terça a Sábado • 08h às 19h30',
    footerText: 'Realçando a sua beleza única, eternizando os seus melhores momentos.',
  },
  colors: {
    primary: '#C68B72',
    bgLight: '#FDF9F6',
    cardLight: '#FFFFFF',
    textLight: '#3D281E',
  },
  layout: {
    showHero: true,
    showServices: true,
    showPortfolio: true,
    showBooking: true,
    showFooter: true,
    heroAlign: 'center',
    serviceCardStyle: 'classic',
    portfolioCols: 4,
  },
  heroImage: '',
  services: [
    { id: 'make', name: 'Maquiagem (Make)', price: 180, duration: '1h30', iconName: 'Sparkles', active: true, desc: 'Maquiagem social, formandas, madrinhas e eventos com produtos de alta fixação.' },
    { id: 'penteado', name: 'Penteados', price: 160, duration: '1h20', iconName: 'Scissors', active: true, desc: 'Penteados clássicos, presos, semi-presos e despojados com acabamento impecável.' },
    { id: 'escova', name: 'Escovas', price: 85, duration: '50m', iconName: 'Star', active: true, desc: 'Escova modelada, lisa ou ondas com brilho intenso e proteção térmica.' },
    { id: 'fotografia', name: 'Fotografia', price: 250, duration: '1h', iconName: 'Camera', active: true, desc: 'Sessão fotográfica profissional em estúdio com iluminação artística.' },
    { id: 'book', name: 'Book com Fotos', price: 450, duration: '2h30', iconName: 'Camera', active: true, desc: 'Experiência completa: Make + Cabelo + Ensaio fotográfico editado.' },
    { id: 'booklove', name: 'Book Love', price: 580, duration: '3h', iconName: 'Heart', active: true, desc: 'Ensaio romântico para casais com produção visual exclusiva.' },
    { id: 'personalizado', name: 'Atendimento Personalizado', price: 320, duration: '2h', iconName: 'Award', active: true, desc: 'Consultoria de beleza, noivas ou atendimento VIP sob medida.' },
  ],
  portfolio: [
    { id: 1, category: 'Make', title: 'Make Glow Dourado', img: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80' },
    { id: 2, category: 'Penteados', title: 'Coque Baixo Clássico', img: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=800&q=80' },
    { id: 3, category: 'Noivas', title: 'Produção Noiva Radiante', img: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=800&q=80' },
    { id: 4, category: 'Ensaio/Book', title: 'Book Feminino em Estúdio', img: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=800&q=80' },
    { id: 5, category: 'Make', title: 'Olho Esfumado Glam', img: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80' },
    { id: 6, category: 'Penteados', title: 'Ondas de Hollywood', img: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=800&q=80' },
    { id: 7, category: 'Ensaio/Book', title: 'Book Love Casal', img: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=800&q=80' },
    { id: 8, category: 'Noivas', title: 'Beauty Editorial Soft', img: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80' },
  ],
};

const SERVICE_ICON_MAP = { Sparkles, Scissors, Star, Camera, Heart, Award };
const TIME_SLOTS = ['08:30', '09:30', '10:30', '11:30', '13:30', '14:30', '15:30', '16:30', '17:30', '18:30'];

const getISODate = (offsetDays = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

const formatCurrency = (value) => (Number(value) || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const SERVICES_LIST = DEFAULT_SITE_CONFIG.services;

const getBirthDateForOffset = (offsetDays, year = 1995) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return `${year}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

const daysUntilBirthday = (birthDateStr) => {
  if (!birthDateStr) return null;
  const parts = birthDateStr.split('-');
  if (parts.length !== 3) return null;
  const month = parseInt(parts[1], 10) - 1;
  const day = parseInt(parts[2], 10);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let next = new Date(today.getFullYear(), month, day);
  if (next < today) next = new Date(today.getFullYear() + 1, month, day);
  return Math.round((next.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
};

const formatDateBR = (isoDate) => {
  if (!isoDate) return '';
  const [y, m, d] = isoDate.split('-');
  return `${d}/${m}/${y}`;
};

const cleanPhoneForWa = (phone) => {
  const digits = (phone || '').replace(/\D/g, '');
  if (!digits) return STUDIO_INFO.phoneRaw;
  return digits.startsWith('55') ? digits : `55${digits}`;
};

const createInitialSeed = () => {
  const today = getISODate(0);
  const tomorrow = getISODate(1);
  const in2Days = getISODate(2);
  return {
    users: [
      { id: 'u1', name: 'Paula Admin', email: 'ADMPAULA@GMAIL.COM', password: '123456789', role: 'Administrador' },
      { id: 'u2', name: 'Godm Life Admin', email: 'godmlife.123@gmail.com', password: '123456789', role: 'Administrador' },
    ],
    clients: [
      { id: 'c1', name: 'Mariana Silva', phone: '(92) 99123-4567', email: 'mariana.silva@email.com', birthDate: getBirthDateForOffset(0, 1996), visits: 8, totalSpent: 1480 },
      { id: 'c2', name: 'Beatriz Souza', phone: '(92) 99234-5678', email: 'beatriz.souza@email.com', birthDate: getBirthDateForOffset(3, 1993), visits: 6, totalSpent: 1120 },
      { id: 'c3', name: 'Camila Oliveira', phone: '(92) 99345-6789', email: 'camila.o@email.com', birthDate: getBirthDateForOffset(7, 1998), visits: 10, totalSpent: 2150 },
      { id: 'c4', name: 'Juliana Costa', phone: '(92) 99456-7890', email: 'juliana.c@email.com', birthDate: '1994-05-14', visits: 5, totalSpent: 890 },
      { id: 'c5', name: 'Fernanda Lima', phone: '(92) 99567-8901', email: 'fernanda.l@email.com', birthDate: '1997-08-22', visits: 4, totalSpent: 760 },
    ],
    appointments: [
      { id: 'a1', clientName: 'Mariana Silva', phone: '(92) 99123-4567', email: 'mariana.silva@email.com', service: 'Maquiagem (Make)', date: today, time: '09:30', status: 'Confirmado', isEncaixe: false, price: 180 },
      { id: 'a2', clientName: 'Beatriz Souza', phone: '(92) 99234-5678', email: 'beatriz.souza@email.com', service: 'Penteados', date: today, time: '13:30', status: 'Pendente', isEncaixe: false, price: 160 },
      { id: 'a3', clientName: 'Camila Oliveira', phone: '(92) 99345-6789', email: 'camila.o@email.com', service: 'Escovas', date: today, time: '15:00', status: 'Confirmado', isEncaixe: true, price: 85 },
      { id: 'a4', clientName: 'Juliana Costa', phone: '(92) 99456-7890', email: 'juliana.c@email.com', service: 'Book com Fotos', date: tomorrow, time: '11:00', status: 'Confirmado', isEncaixe: false, price: 450 },
      { id: 'a5', clientName: 'Fernanda Lima', phone: '(92) 99567-8901', email: 'fernanda.l@email.com', service: 'Book Love', date: in2Days, time: '16:30', status: 'Pendente', isEncaixe: false, price: 580 },
    ],
    transactions: [
      { id: 't1', type: 'income', date: getISODate(-5), description: 'Maquiagem Social + Penteado', category: 'Serviços', client: 'Camila Oliveira', paymentMethod: 'Pix', amount: 340 },
      { id: 't2', type: 'income', date: getISODate(-3), description: 'Book com Fotos', category: 'Serviços', client: 'Mariana Silva', paymentMethod: 'Cartão de Crédito', amount: 450 },
      { id: 't3', type: 'income', date: getISODate(-1), description: 'Escova + Gloss Labial', category: 'Venda de Produto', client: 'Beatriz Souza', paymentMethod: 'Pix', amount: 145 },
      { id: 't4', type: 'income', date: today, description: 'Maquiagem (Make)', category: 'Serviços', client: 'Mariana Silva', paymentMethod: 'Pix', amount: 180 },
      { id: 't5', type: 'expense', date: getISODate(-4), description: 'Reposição Base Alta Cobertura', category: 'Produtos', client: '', paymentMethod: 'Pix', amount: 220 },
      { id: 't6', type: 'expense', date: getISODate(-2), description: 'Spray Fixador e Cílios', category: 'Materiais', client: '', paymentMethod: 'Cartão de Débito', amount: 135 },
      { id: 't7', type: 'expense', date: today, description: 'Energia e Internet Estúdio', category: 'Custos Fixos', client: '', paymentMethod: 'Boleto', amount: 180 },
    ],
    products: [
      { id: 'p1', name: 'Base Matte Alta Cobertura', category: 'Maquiagem', quantity: 2, minStock: 3, costPrice: 65, salePrice: 120 },
      { id: 'p2', name: 'Spray Fixador Extra Forte', category: 'Cabelo', quantity: 1, minStock: 2, costPrice: 48, salePrice: 95 },
      { id: 'p3', name: 'Gloss Labial Rose Gold', category: 'Venda', quantity: 12, minStock: 4, costPrice: 22, salePrice: 55 },
      { id: 'p4', name: 'Paleta de Sombras Nude', category: 'Maquiagem', quantity: 5, minStock: 2, costPrice: 90, salePrice: 180 },
      { id: 'p5', name: 'Cílios Postiços 3D', category: 'Maquiagem', quantity: 18, minStock: 5, costPrice: 8, salePrice: 25 },
    ],
  };
};

const LogoAG = ({ dark = false, compact = false, title = 'Ana Gomes', subtitle = 'MAKEUP & HAIR', primaryColor = '#C68B72' }) => (
  <div className={`flex flex-col items-center select-none ${compact ? 'scale-90' : ''}`}>
    <svg width={compact ? 48 : 68} height={compact ? 40 : 54} viewBox="0 0 120 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Monograma AG Ana Gomes">
      <defs>
        <linearGradient id="roseGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={dark ? '#F0C3AE' : '#E4B69F'} />
          <stop offset="50%" stopColor={dark ? '#D9A087' : primaryColor} />
          <stop offset="100%" stopColor={dark ? '#B57B63' : '#A86B53'} />
        </linearGradient>
      </defs>
      <path d="M18 82L48 12L78 82M29 58H67M12 82H25M71 82H84" stroke="url(#roseGoldGrad)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M104 34C98 22 86 16 72 18C52 21 40 38 43 58C46 76 62 86 80 83C94 81 104 70 106 54H81" stroke="url(#roseGoldGrad)" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <div className={`font-serif tracking-wide leading-none ${compact ? 'text-lg' : 'text-2xl'} font-semibold ${dark ? 'text-[#F5EAE2]' : 'text-[#3D281E]'}`} style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
      {title}
    </div>
    <div className="flex items-center gap-2 w-full justify-center my-1">
      <span className={`h-[1px] ${compact ? 'w-6' : 'w-10'}`} style={{ background: `linear-gradient(to right, transparent, ${primaryColor})` }} />
      <svg width="8" height="8" viewBox="0 0 10 10" fill="none">
        <path d="M5 0L6.5 3.5L10 5L6.5 6.5L5 10L3.5 6.5L0 5L3.5 3.5L5 0Z" fill={primaryColor} />
      </svg>
      <span className={`h-[1px] ${compact ? 'w-6' : 'w-10'}`} style={{ background: `linear-gradient(to left, transparent, ${primaryColor})` }} />
    </div>
    <div className={`text-[9px] tracking-[0.28em] uppercase font-medium ${dark ? 'text-[#D9A087]' : 'text-[#8C6F61]'}`}>
      {subtitle}
    </div>
  </div>
);

export default function App() {
  const [view, setView] = useState('public');
  const [adminTab, setAdminTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [adminDrawerOpen, setAdminDrawerOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3500);
  };

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('ag_session_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [store, setStore] = useState(() => {
    try {
      const saved = localStorage.getItem('ag_studio_data_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        const seed = createInitialSeed();
        return {
          users: Array.isArray(parsed.users) && parsed.users.length ? parsed.users : seed.users,
          clients: Array.isArray(parsed.clients) ? parsed.clients : seed.clients,
          appointments: Array.isArray(parsed.appointments) ? parsed.appointments : seed.appointments,
          transactions: Array.isArray(parsed.transactions) ? parsed.transactions : seed.transactions,
          products: Array.isArray(parsed.products) ? parsed.products : seed.products,
        };
      }
    } catch {}
    return createInitialSeed();
  });

  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem('ag_theme') === 'dark';
    } catch {
      return false;
    }
  });

  const [siteConfig, setSiteConfig] = useState(() => {
    try {
      const saved = localStorage.getItem('ag_site_config_v1');
      if (saved) return { ...DEFAULT_SITE_CONFIG, ...JSON.parse(saved) };
    } catch {}
    return DEFAULT_SITE_CONFIG;
  });

  const [cmsTab, setCmsTab] = useState('info');
  const [newPortfolioItem, setNewPortfolioItem] = useState({ title: '', category: 'Make', img: '' });
  const [newServiceItem, setNewServiceItem] = useState({ name: '', desc: '', duration: '1h', price: 150, iconName: 'Sparkles' });

  useEffect(() => {
    try { localStorage.setItem('ag_site_config_v1', JSON.stringify(siteConfig)); } catch {}
  }, [siteConfig]);

  const handleImageUpload = (file, callback) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => { if (typeof reader.result === 'string') callback(reader.result); };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@300;400;500;600;700&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => { if (document.head.contains(link)) document.head.removeChild(link); };
  }, []);

  useEffect(() => { try { localStorage.setItem('ag_studio_data_v1', JSON.stringify(store)); } catch {} }, [store]);
  useEffect(() => { try { localStorage.setItem('ag_theme', darkMode ? 'dark' : 'light'); } catch {} }, [darkMode]);
  useEffect(() => {
    try {
      if (currentUser) localStorage.setItem('ag_session_user', JSON.stringify(currentUser));
      else localStorage.removeItem('ag_session_user');
    } catch {}
  }, [currentUser]);

  const lowStockProducts = useMemo(() => store.products.filter((p) => Number(p.quantity) <= Number(p.minStock)), [store.products]);
  const upcomingBirthdays = useMemo(
    () => store.clients.map((c) => ({ ...c, daysLeft: daysUntilBirthday(c.birthDate) })).filter((c) => c.daysLeft !== null && c.daysLeft <= 7).sort((a, b) => a.daysLeft - b.daysLeft),
    [store.clients]
  );
  const totalNotifications = lowStockProducts.length + upcomingBirthdays.length;

  const bgMain = darkMode ? 'bg-[#1A1513] text-[#F5EAE2]' : 'bg-[#FDF9F6] text-[#3D281E]';
  const bgAlt = darkMode ? 'bg-[#241D1A]' : 'bg-[#F6EAE1]';
  const cardCls = darkMode ? 'bg-[#241D1A] border border-[#3D2F2A] text-[#F5EAE2]' : 'bg-white border border-[#EBD9CC] text-[#3D281E]';
  const inputCls = darkMode ? 'bg-[#1A1513] border border-[#3D2F2A] text-[#F5EAE2] placeholder-[#8C6F61]' : 'bg-[#FDF9F6] border border-[#EBD9CC] text-[#3D281E] placeholder-[#8C6F61]';
  const textMuted = darkMode ? 'text-[#C4A899]' : 'text-[#8C6F61]';
  const btnRose = 'bg-gradient-to-r from-[#E4B69F] via-[#C68B72] to-[#A86B53] hover:opacity-95 text-white font-medium shadow-md transition-all cursor-pointer';

  const [portfolioFilter, setPortfolioFilter] = useState('Todos');
  const [lightboxImg, setLightboxImg] = useState(null);
  const [bookingForm, setBookingForm] = useState({
    service: siteConfig.services[0]?.name || SERVICES_LIST[0].name,
    date: getISODate(0),
    time: '',
    name: '',
    phone: '',
    email: '',
    birthDate: '',
  });
  const [bookingSuccess, setBookingSuccess] = useState(null);

  const occupiedTimesForDate = useMemo(
    () => store.appointments.filter((a) => a.date === bookingForm.date && a.status !== 'Cancelado').map((a) => a.time),
    [store.appointments, bookingForm.date]
  );

  const handlePublicBookingSubmit = (e) => {
    e.preventDefault();
    if (!bookingForm.time) return addToast('Selecione um horário disponível.', 'error');
    if (!bookingForm.name.trim() || !bookingForm.phone.trim()) return addToast('Informe nome e WhatsApp.', 'error');
    const svcObj = siteConfig.services.find((s) => s.name === bookingForm.service);
    const newAppt = {
      id: 'a_' + Date.now(),
      clientName: bookingForm.name.trim(),
      phone: bookingForm.phone.trim(),
      email: bookingForm.email.trim(),
      service: bookingForm.service,
      date: bookingForm.date,
      time: bookingForm.time,
      status: 'Pendente',
      isEncaixe: false,
      price: svcObj ? svcObj.price : 0,
    };
    setStore((prev) => ({ ...prev, appointments: [newAppt, ...prev.appointments] }));
    setBookingSuccess(newAppt);
    setBookingForm((prev) => ({ ...prev, time: '', name: '', phone: '', email: '', birthDate: '' }));
    addToast('Agendamento confirmado e sincronizado com o estúdio!');
  };

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [forgotModalOpen, setForgotModalOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    const user = store.users.find((u) => u.email.toLowerCase() === loginEmail.trim().toLowerCase() && u.password === loginPass);
    if (user) {
      setCurrentUser(user);
      setView('admin');
      setAdminTab('dashboard');
      addToast(`Bem-vinda(o), ${user.name}!`);
    } else {
      addToast('E-mail ou senha incorretos.', 'error');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setView('public');
    addToast('Você saiu do Painel Administrativo.');
  };

  const [agendaViewMode, setAgendaViewMode] = useState('dia');
  const [agendaDate, setAgendaDate] = useState(getISODate(0));
  const [newApptModal, setNewApptModal] = useState(false);
  const [manualAppt, setManualAppt] = useState({ clientName: '', phone: '', email: '', service: SERVICES_LIST[0].name, date: getISODate(0), time: '10:00', isEncaixe: false, price: 180 });
  const [finFilter, setFinFilter] = useState('mes');
  const [newTxModal, setNewTxModal] = useState(false);
  const [newTx, setNewTx] = useState({ type: 'income', date: getISODate(0), description: '', category: 'Serviços', client: '', paymentMethod: 'Pix', amount: '' });
  const [newProdModal, setNewProdModal] = useState(false);
  const [editingProd, setEditingProd] = useState(null);
  const [prodForm, setProdForm] = useState({ name: '', category: 'Maquiagem', quantity: 0, minStock: 2, costPrice: 0, salePrice: 0 });
  const [newClientModal, setNewClientModal] = useState(false);
  const [clientForm, setClientForm] = useState({ name: '', phone: '', email: '', birthDate: '', visits: 1, totalSpent: 0 });
  const [newUserForm, setNewUserForm] = useState({ name: '', email: '', password: '' });

  const filteredTransactions = useMemo(() => {
    const today = getISODate(0);
    const currentMonth = today.slice(0, 7);
    const currentYear = today.slice(0, 4);
    return store.transactions.filter((t) => {
      if (finFilter === 'dia') return t.date === today;
      if (finFilter === 'mes') return t.date.startsWith(currentMonth);
      if (finFilter === 'ano') return t.date.startsWith(currentYear);
      return true;
    });
  }, [store.transactions, finFilter]);

  const grossIncome = useMemo(() => filteredTransactions.filter((t) => t.type === 'income').reduce((s, t) => s + Number(t.amount), 0), [filteredTransactions]);
  const totalExpenses = useMemo(() => filteredTransactions.filter((t) => t.type === 'expense').reduce((s, t) => s + Number(t.amount), 0), [filteredTransactions]);
  const netIncome = grossIncome - totalExpenses;

  const chartFinanceData = useMemo(() => [
    { name: 'Receita Bruta', valor: grossIncome, fill: '#C68B72' },
    { name: 'Despesas', valor: totalExpenses, fill: '#8C6F61' },
    { name: 'Receita Líquida', valor: Math.max(0, netIncome), fill: '#4A7C59' },
  ], [grossIncome, totalExpenses, netIncome]);

  const chartServicesData = useMemo(() => {
    const counts = {};
    store.appointments.forEach((a) => { counts[a.service] = (counts[a.service] || 0) + 1; });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [store.appointments]);

  const PIE_COLORS = ['#C68B72', '#E4B69F', '#A86B53', '#8C6F61', '#5E4032', '#D9A087'];

  const handleExportCSV = () => {
    let csv = 'TIPO;DATA;DESCRICAO;CATEGORIA;CLIENTE;VALOR\n';
    store.transactions.forEach((t) => { csv += `${t.type === 'income' ? 'RECEITA' : 'DESPESA'};${t.date};${t.description};${t.category};${t.client};${t.amount}\n`; });
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `relatorio-ana-gomes-${getISODate(0)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    addToast('Relatório CSV exportado!');
  };

  const ToastContainer = () => (
    <div className="fixed bottom-4 right-4 z-[9999] flex flex-col gap-2 max-w-sm w-full px-4 pointer-events-none print:hidden">
      {toasts.map((t) => (
        <div key={t.id} className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium ${t.type === 'error' ? 'bg-red-600 text-white border-red-700' : cardCls}`}>
          {t.type === 'error' ? <AlertTriangle size={18} /> : <CheckCircle size={18} className="text-[#C68B72]" />}
          <span className="flex-1">{t.message}</span>
        </div>
      ))}
    </div>
  );

  if (view === 'login') {
    return (
      <div className={`min-h-screen flex items-center justify-center p-4 ${bgMain}`}>
        <ToastContainer />
        <div className={`w-full max-w-md rounded-2xl p-8 shadow-xl ${cardCls}`}>
          <div className="flex justify-between items-center mb-6">
            <button onClick={() => setView('public')} className={`text-sm flex items-center gap-1 cursor-pointer ${textMuted}`}><ChevronLeft size={16} /> Voltar ao site</button>
            <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-full border cursor-pointer">{darkMode ? <Sun size={18} /> : <Moon size={18} />}</button>
          </div>
          <LogoAG dark={darkMode} />
          <form onSubmit={handleLogin} className="space-y-4 mt-6">
            <input type="email" required value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} placeholder="E-mail" className={`w-full rounded-xl px-4 py-3 text-sm border ${inputCls}`} />
            <div className="relative">
              <input type={showPass ? 'text' : 'password'} required value={loginPass} onChange={(e) => setLoginPass(e.target.value)} placeholder="Senha" className={`w-full rounded-xl px-4 py-3 pr-10 text-sm border ${inputCls}`} />
              <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer">{showPass ? <EyeOff size={18} /> : <Eye size={18} />}</button>
            </div>
            <button type="button" onClick={() => setForgotModalOpen(true)} className="text-xs text-[#C68B72] hover:underline cursor-pointer">Esqueci minha senha</button>
            <button type="submit" className={`w-full py-3 rounded-xl text-sm flex items-center justify-center gap-2 ${btnRose}`}><LogIn size={18} /> Entrar no Painel ADM</button>
          </form>
        </div>
        {forgotModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
            <div className={`w-full max-w-sm rounded-2xl p-6 ${cardCls}`}>
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-serif text-xl font-semibold">Redefinir Senha</h3>
                <button onClick={() => setForgotModalOpen(false)} className="cursor-pointer"><X size={20} /></button>
              </div>
              <form onSubmit={(e) => { e.preventDefault(); addToast(`Link enviado para ${forgotEmail}`); setForgotModalOpen(false); }} className="space-y-3">
                <input type="email" required value={forgotEmail} onChange={(e) => setForgotEmail(e.target.value)} placeholder="seu@email.com" className={`w-full rounded-xl px-3 py-2 text-sm border ${inputCls}`} />
                <button type="submit" className={`w-full py-2.5 rounded-xl text-sm ${btnRose}`}>Enviar</button>
              </form>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (view === 'admin' && currentUser) {
    const adminNavItems = [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'editor', label: 'Editor do Site', icon: Palette },
      { id: 'agenda', label: 'Agenda & Encaixes', icon: Calendar },
      { id: 'financeiro', label: 'Financeiro', icon: DollarSign },
      { id: 'estoque', label: 'Estoque', icon: Package, badge: lowStockProducts.length },
      { id: 'clientes', label: 'Clientes & Ranking', icon: Users, badge: upcomingBirthdays.length },
      { id: 'usuarios', label: 'Usuários ADM', icon: Shield },
      { id: 'relatorios', label: 'Relatórios', icon: FileDown },
    ];

    const SidebarContent = () => (
      <div className="flex flex-col h-full justify-between p-4">
        <div>
          <div className="py-4 mb-4 border-b border-[#EBD9CC]/30"><LogoAG dark={darkMode} compact /></div>
          <nav className="space-y-1">
            {adminNavItems.map((item) => {
              const Icon = item.icon;
              const active = adminTab === item.id;
              return (
                <button key={item.id} onClick={() => { setAdminTab(item.id); setAdminDrawerOpen(false); }} className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium cursor-pointer ${active ? btnRose : darkMode ? 'text-[#C4A899] hover:bg-[#2E2521]' : 'text-[#5E4032] hover:bg-[#F6EAE1]'}`}>
                  <span className="flex items-center gap-3"><Icon size={18} />{item.label}</span>
                  {item.badge > 0 && <span className="text-[11px] px-2 py-0.5 rounded-full font-bold bg-red-500 text-white">{item.badge}</span>}
                </button>
              );
            })}
          </nav>
        </div>
        <div className="space-y-2 pt-4 border-t border-[#EBD9CC]/30">
          <button onClick={() => setDarkMode(!darkMode)} className="w-full py-2 rounded-xl text-xs border cursor-pointer">{darkMode ? 'Modo Claro' : 'Modo Escuro'}</button>
          <button onClick={() => setView('public')} className="w-full py-2 rounded-xl text-xs border cursor-pointer">Ver Site Público</button>
          <button onClick={handleLogout} className="w-full py-2 rounded-xl text-xs bg-red-500/10 text-red-500 cursor-pointer">Sair do ADM</button>
        </div>
      </div>
    );

    return (
      <div className={`min-h-screen flex ${bgMain}`}>
        <ToastContainer />
        <aside className={`hidden lg:block w-64 shrink-0 border-r ${darkMode ? 'bg-[#241D1A] border-[#3D2F2A]' : 'bg-white border-[#EBD9CC]'}`}><SidebarContent /></aside>
        {adminDrawerOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div className="fixed inset-0 bg-black/50" onClick={() => setAdminDrawerOpen(false)} />
            <div className={`relative w-64 h-full ${darkMode ? 'bg-[#241D1A]' : 'bg-white'}`}><SidebarContent /></div>
          </div>
        )}
        <div className="flex-1 flex flex-col min-w-0">
          <header className={`sticky top-0 z-30 h-16 px-4 sm:px-6 flex items-center justify-between border-b ${darkMode ? 'bg-[#241D1A] border-[#3D2F2A]' : 'bg-white border-[#EBD9CC]'}`}>
            <div className="flex items-center gap-3">
              <button onClick={() => setAdminDrawerOpen(true)} className="lg:hidden p-2 cursor-pointer"><Menu size={22} /></button>
              <h1 className="font-serif text-xl font-semibold">{adminNavItems.find((i) => i.id === adminTab)?.label}</h1>
            </div>
            <button onClick={() => setNotifOpen(!notifOpen)} className="relative p-2 rounded-full border cursor-pointer">
              <Bell size={18} />
              {totalNotifications > 0 && <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">{totalNotifications}</span>}
            </button>
          </header>

          <main className="p-4 sm:p-6 flex-1 space-y-6 max-w-7xl w-full mx-auto">
            {adminTab === 'editor' && (
              <div className="space-y-4">
                <div className={`p-5 rounded-2xl ${cardCls} flex flex-wrap justify-between items-center gap-3`}>
                  <div>
                    <h2 className="font-serif text-2xl font-semibold">Editor do Site (Vitrine Pública)</h2>
                    <p className={`text-sm ${textMuted}`}>Altere textos, preços, cores, layout e fotos em tempo real.</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => { setSiteConfig(DEFAULT_SITE_CONFIG); addToast('Padrão restaurado!'); }} className="px-3 py-2 rounded-xl text-xs border cursor-pointer">Restaurar</button>
                    <button onClick={() => setView('public')} className={`px-4 py-2 rounded-xl text-xs ${btnRose}`}>Ver Vitrine</button>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'info', label: 'Informações' },
                    { id: 'services', label: 'Serviços & Valores' },
                    { id: 'colors', label: 'Cores' },
                    { id: 'layout', label: 'Layout' },
                    { id: 'photos', label: 'Fotos' },
                  ].map((t) => (
                    <button key={t.id} onClick={() => setCmsTab(t.id)} className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer ${cmsTab === t.id ? btnRose : cardCls}`}>{t.label}</button>
                  ))}
                </div>

                {cmsTab === 'info' && (
                  <div className={`p-6 rounded-2xl ${cardCls} grid grid-cols-1 md:grid-cols-2 gap-4`}>
                    <input type="text" value={siteConfig.info.heroPhrase} onChange={(e) => setSiteConfig({ ...siteConfig, info: { ...siteConfig.info, heroPhrase: e.target.value } })} className={`md:col-span-2 rounded-xl px-3 py-2 text-sm border ${inputCls}`} />
                    <input type="text" value={siteConfig.info.location} onChange={(e) => setSiteConfig({ ...siteConfig, info: { ...siteConfig.info, location: e.target.value } })} className={`rounded-xl px-3 py-2 text-sm border ${inputCls}`} />
                    <input type="text" value={siteConfig.info.phoneDisplay} onChange={(e) => setSiteConfig({ ...siteConfig, info: { ...siteConfig.info, phoneDisplay: e.target.value } })} className={`rounded-xl px-3 py-2 text-sm border ${inputCls}`} />
                  </div>
                )}

                {cmsTab === 'services' && (
                  <div className={`p-5 rounded-2xl ${cardCls} space-y-3`}>
                    {siteConfig.services.map((svc, idx) => (
                      <div key={svc.id} className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
                        <input type="text" value={svc.name} onChange={(e) => { const arr = [...siteConfig.services]; arr[idx] = { ...svc, name: e.target.value }; setSiteConfig({ ...siteConfig, services: arr }); }} className={`rounded-xl px-3 py-2 text-sm border ${inputCls}`} />
                        <input type="number" value={svc.price} onChange={(e) => { const arr = [...siteConfig.services]; arr[idx] = { ...svc, price: Number(e.target.value) }; setSiteConfig({ ...siteConfig, services: arr }); }} className={`rounded-xl px-3 py-2 text-sm border ${inputCls}`} />
                        <input type="text" value={svc.duration} onChange={(e) => { const arr = [...siteConfig.services]; arr[idx] = { ...svc, duration: e.target.value }; setSiteConfig({ ...siteConfig, services: arr }); }} className={`rounded-xl px-3 py-2 text-sm border ${inputCls}`} />
                      </div>
                    ))}
                  </div>
                )}

                {cmsTab === 'colors' && (
                  <div className={`p-6 rounded-2xl ${cardCls} grid grid-cols-2 lg:grid-cols-4 gap-3`}>
                    {COLOR_PRESETS.map((preset) => (
                      <button key={preset.name} type="button" onClick={() => setSiteConfig({ ...siteConfig, colors: { primary: preset.primary, bgLight: preset.bgLight, cardLight: preset.cardLight, textLight: preset.textLight } })} className="p-3 rounded-xl border text-left cursor-pointer">
                        <div className="flex gap-1.5 mb-2"><span className="w-5 h-5 rounded-full border" style={{ backgroundColor: preset.primary }} /><span className="w-5 h-5 rounded-full border" style={{ backgroundColor: preset.bgLight }} /></div>
                        <span className="text-xs font-semibold">{preset.name}</span>
                      </button>
                    ))}
                  </div>
                )}

                {cmsTab === 'layout' && (
                  <div className={`p-6 rounded-2xl ${cardCls} grid grid-cols-3 gap-2`}>
                    {[2, 3, 4].map((cols) => (
                      <button key={cols} type="button" onClick={() => setSiteConfig({ ...siteConfig, layout: { ...siteConfig.layout, portfolioCols: cols } })} className={`py-2.5 rounded-xl text-xs font-semibold cursor-pointer ${siteConfig.layout.portfolioCols === cols ? btnRose : cardCls}`}>{cols} Colunas</button>
                    ))}
                  </div>
                )}

                {cmsTab === 'photos' && (
                  <div className={`p-5 rounded-2xl ${cardCls} space-y-3`}>
                    <label className={`px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${btnRose}`}>
                      <Upload size={14} /> Enviar Foto do Hero
                      <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e.target.files?.[0], (base64) => setSiteConfig({ ...siteConfig, heroImage: base64 }))} />
                    </label>
                  </div>
                )}
              </div>
            )}

            {adminTab === 'dashboard' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className={`p-5 rounded-2xl ${cardCls}`}><p className={`text-xs ${textMuted}`}>Receita Bruta</p><p className="text-2xl font-bold text-emerald-600">{formatCurrency(grossIncome)}</p></div>
                  <div className={`p-5 rounded-2xl ${cardCls}`}><p className={`text-xs ${textMuted}`}>Despesas</p><p className="text-2xl font-bold text-red-500">{formatCurrency(totalExpenses)}</p></div>
                  <div className={`p-5 rounded-2xl ${cardCls}`}><p className={`text-xs ${textMuted}`}>Receita Líquida</p><p className="text-2xl font-bold text-[#C68B72]">{formatCurrency(netIncome)}</p></div>
                  <div className={`p-5 rounded-2xl ${cardCls}`}><p className={`text-xs ${textMuted}`}>Agendamentos</p><p className="text-2xl font-bold">{store.appointments.length}</p></div>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className={`p-5 rounded-2xl ${cardCls} h-72`}>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartFinanceData}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" /><YAxis /><Tooltip /><Bar dataKey="valor" radius={[8, 8, 0, 0]} /></BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className={`p-5 rounded-2xl ${cardCls} h-72`}>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart><Pie data={chartServicesData} dataKey="value" nameKey="name" outerRadius={80}>{chartServicesData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}</Pie><Tooltip /><Legend /></PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            )}

            {adminTab === 'agenda' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <input type="date" value={agendaDate} onChange={(e) => setAgendaDate(e.target.value)} className={`px-3 py-2 rounded-xl text-sm border ${inputCls}`} />
                  <button onClick={() => setNewApptModal(true)} className={`px-4 py-2 rounded-xl text-sm flex items-center gap-2 ${btnRose}`}><Plus size={16} /> Novo / Encaixe</button>
                </div>
                <div className={`rounded-2xl overflow-x-auto ${cardCls}`}>
                  <table className="w-full text-left text-sm">
                    <thead className={bgAlt}><tr><th className="p-3">Hora</th><th className="p-3">Cliente</th><th className="p-3">Serviço</th><th className="p-3">WhatsApp</th></tr></thead>
                    <tbody>
                      {store.appointments.map((a) => (
                        <tr key={a.id} className="border-t border-[#EBD9CC]/30">
                          <td className="p-3">{formatDateBR(a.date)} {a.time} {a.isEncaixe && <span className="text-amber-600 font-bold text-xs">ENCAIXE</span>}</td>
                          <td className="p-3">{a.clientName}</td>
                          <td className="p-3">{a.service}</td>
                          <td className="p-3"><a href={`https://wa.me/${cleanPhoneForWa(a.phone)}`} target="_blank" rel="noreferrer" className="text-emerald-600 underline">Lembrete</a></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {newApptModal && (
                  <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
                    <form onSubmit={(e) => { e.preventDefault(); setStore((p) => ({ ...p, appointments: [{ ...manualAppt, id: 'a_' + Date.now(), status: 'Confirmado' }, ...p.appointments] })); setNewApptModal(false); addToast('Salvo!'); }} className={`w-full max-w-md rounded-2xl p-6 space-y-3 ${cardCls}`}>
                      <h3 className="font-serif text-xl font-semibold">Novo Agendamento</h3>
                      <input type="text" required placeholder="Cliente" value={manualAppt.clientName} onChange={(e) => setManualAppt({ ...manualAppt, clientName: e.target.value })} className={`w-full rounded-xl px-3 py-2 text-sm border ${inputCls}`} />
                      <input type="text" required placeholder="WhatsApp" value={manualAppt.phone} onChange={(e) => setManualAppt({ ...manualAppt, phone: e.target.value })} className={`w-full rounded-xl px-3 py-2 text-sm border ${inputCls}`} />
                      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={manualAppt.isEncaixe} onChange={(e) => setManualAppt({ ...manualAppt, isEncaixe: e.target.checked })} /> Encaixe</label>
                      <button type="submit" className={`w-full py-2.5 rounded-xl text-sm ${btnRose}`}>Salvar</button>
                    </form>
                  </div>
                )}
              </div>
            )}

            {adminTab === 'financeiro' && (
              <div className="space-y-4">
                <div className="flex gap-2">
                  {['dia', 'mes', 'ano', 'todos'].map((f) => <button key={f} onClick={() => setFinFilter(f)} className={`px-3 py-1.5 rounded-lg text-xs uppercase cursor-pointer ${finFilter === f ? btnRose : cardCls}`}>{f}</button>)}
                  <button onClick={() => setNewTxModal(true)} className={`ml-auto px-4 py-2 rounded-xl text-sm ${btnRose}`}>Novo Lançamento</button>
                </div>
                <div className={`rounded-2xl overflow-x-auto ${cardCls}`}>
                  <table className="w-full text-left text-sm">
                    <thead className={bgAlt}><tr><th className="p-3">Data</th><th className="p-3">Descrição</th><th className="p-3 text-right">Valor</th></tr></thead>
                    <tbody>
                      {filteredTransactions.map((t) => (
                        <tr key={t.id} className="border-t border-[#EBD9CC]/30">
                          <td className="p-3">{formatDateBR(t.date)}</td>
                          <td className="p-3">{t.description}</td>
                          <td className={`p-3 text-right font-bold ${t.type === 'income' ? 'text-emerald-600' : 'text-red-500'}`}>{formatCurrency(t.amount)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {newTxModal && (
                  <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
                    <form onSubmit={(e) => { e.preventDefault(); setStore((p) => ({ ...p, transactions: [{ ...newTx, id: 't_' + Date.now(), amount: Number(newTx.amount) }, ...p.transactions] })); setNewTxModal(false); addToast('Lançamento salvo!'); }} className={`w-full max-w-md rounded-2xl p-6 space-y-3 ${cardCls}`}>
                      <select value={newTx.type} onChange={(e) => setNewTx({ ...newTx, type: e.target.value })} className={`w-full rounded-xl px-3 py-2 text-sm border ${inputCls}`}><option value="income">Entrada</option><option value="expense">Saída</option></select>
                      <input type="text" required placeholder="Descrição" value={newTx.description} onChange={(e) => setNewTx({ ...newTx, description: e.target.value })} className={`w-full rounded-xl px-3 py-2 text-sm border ${inputCls}`} />
                      <input type="number" required placeholder="Valor" value={newTx.amount} onChange={(e) => setNewTx({ ...newTx, amount: e.target.value })} className={`w-full rounded-xl px-3 py-2 text-sm border ${inputCls}`} />
                      <button type="submit" className={`w-full py-2.5 rounded-xl text-sm ${btnRose}`}>Salvar</button>
                    </form>
                  </div>
                )}
              </div>
            )}

            {adminTab === 'estoque' && (
              <div className={`rounded-2xl overflow-x-auto ${cardCls}`}>
                <table className="w-full text-left text-sm">
                  <thead className={bgAlt}><tr><th className="p-3">Produto</th><th className="p-3">Qtd</th><th className="p-3">Mínimo</th></tr></thead>
                  <tbody>
                    {store.products.map((p) => (
                      <tr key={p.id} className="border-t border-[#EBD9CC]/30">
                        <td className="p-3">{p.name}</td>
                        <td className="p-3">{p.quantity}</td>
                        <td className="p-3">{p.minStock} {p.quantity <= p.minStock && <span className="text-red-500 font-bold ml-2">BAIXO</span>}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {adminTab === 'clientes' && (
              <div className={`rounded-2xl overflow-x-auto ${cardCls}`}>
                <table className="w-full text-left text-sm">
                  <thead className={bgAlt}><tr><th className="p-3">Cliente</th><th className="p-3">Atendimentos</th><th className="p-3">Total</th></tr></thead>
                  <tbody>
                    {store.clients.map((c) => (
                      <tr key={c.id} className="border-t border-[#EBD9CC]/30">
                        <td className="p-3">{c.name}</td>
                        <td className="p-3">{c.visits}</td>
                        <td className="p-3">{formatCurrency(c.totalSpent)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {adminTab === 'usuarios' && (
              <div className={`p-6 rounded-2xl ${cardCls} space-y-3`}>
                {store.users.map((u) => <div key={u.id} className="flex justify-between py-2 border-b border-[#EBD9CC]/30"><span>{u.name}</span><span>{u.email}</span></div>)}
              </div>
            )}

            {adminTab === 'relatorios' && (
              <div className={`p-6 rounded-2xl ${cardCls} flex gap-3`}>
                <button onClick={handleExportCSV} className={`px-4 py-2.5 rounded-xl text-sm ${btnRose}`}>Exportar CSV</button>
                <button onClick={() => window.print()} className="px-4 py-2.5 rounded-xl text-sm border cursor-pointer">Imprimir / PDF</button>
              </div>
            )}
          </main>
        </div>
      </div>
    );
  }

  const filteredPortfolio = portfolioFilter === 'Todos' ? siteConfig.portfolio : siteConfig.portfolio.filter((item) => item.category === portfolioFilter);
  const portfolioGridClass = siteConfig.layout.portfolioCols === 2 ? 'grid-cols-1 sm:grid-cols-2' : siteConfig.layout.portfolioCols === 3 ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';

  return (
    <div className={`min-h-screen ${bgMain}`} style={{ fontFamily: "'Inter', sans-serif" }}>
      <ToastContainer />
      <header className={`sticky top-0 z-40 border-b backdrop-blur-md ${darkMode ? 'bg-[#1A1513]/90 border-[#3D2F2A]' : 'bg-[#FDF9F6]/90 border-[#EBD9CC]'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <a href="#inicio"><LogoAG dark={darkMode} compact title={siteConfig.info.name} subtitle={siteConfig.info.subtitle} primaryColor={siteConfig.colors.primary} /></a>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <a href="#inicio">Início</a><a href="#servicos">Serviços</a><a href="#portfolio">Portfólio</a><a href="#agendamento">Agendamento</a><a href="#contato">Contato</a>
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-full border cursor-pointer">{darkMode ? <Sun size={18} /> : <Moon size={18} />}</button>
            <button onClick={() => setView(currentUser ? 'admin' : 'login')} className={`px-4 py-2 rounded-full text-xs font-semibold ${btnRose}`}>Área ADM</button>
          </div>
        </div>
      </header>

      {siteConfig.layout.showHero && (
        <section id="inicio" className={`py-16 sm:py-24 ${bgAlt}`}>
          <div className="max-w-5xl mx-auto px-4 text-center space-y-6">
            <LogoAG dark={darkMode} title={siteConfig.info.name} subtitle={siteConfig.info.subtitle} primaryColor={siteConfig.colors.primary} />
            <h1 className="text-3xl sm:text-5xl font-serif font-semibold" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>{siteConfig.info.heroPhrase}</h1>
            <p className={`max-w-2xl mx-auto text-sm sm:text-base ${textMuted}`}>{siteConfig.info.heroSummary}</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#agendamento" className={`px-7 py-3.5 rounded-full text-sm ${btnRose}`}>Agendar Horário</a>
              <a href={siteConfig.info.whatsappLink} target="_blank" rel="noreferrer" className="px-7 py-3.5 rounded-full text-sm border border-[#C68B72]">Falar no WhatsApp</a>
            </div>
          </div>
        </section>
      )}

      {siteConfig.layout.showServices && (
        <section id="servicos" className="max-w-7xl mx-auto px-4 py-16">
          <h2 className="text-3xl font-serif font-semibold text-center mb-10" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>Nossos Serviços</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteConfig.services.filter((s) => s.active).map((svc) => {
              const Icon = SERVICE_ICON_MAP[svc.iconName] || Sparkles;
              return (
                <div key={svc.id} className={`p-6 rounded-2xl ${cardCls}`}>
                  <Icon size={24} className="text-[#C68B72] mb-3" />
                  <h3 className="font-serif text-2xl font-semibold">{svc.name}</h3>
                  <p className={`text-sm my-2 ${textMuted}`}>{svc.desc}</p>
                  <div className="flex justify-between pt-3 border-t border-[#EBD9CC]/30">
                    <span className="font-bold text-[#C68B72]">{formatCurrency(svc.price)}</span>
                    <span className={`text-xs ${textMuted}`}>{svc.duration}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {siteConfig.layout.showPortfolio && (
        <section id="portfolio" className={`py-16 ${bgAlt}`}>
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-serif font-semibold text-center mb-6" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>Portfólio</h2>
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {['Todos', 'Make', 'Penteados', 'Noivas', 'Ensaio/Book'].map((cat) => (
                <button key={cat} onClick={() => setPortfolioFilter(cat)} className={`px-4 py-1.5 rounded-full text-xs cursor-pointer ${portfolioFilter === cat ? btnRose : cardCls}`}>{cat}</button>
              ))}
            </div>
            <div className={`grid ${portfolioGridClass} gap-4`}>
              {filteredPortfolio.map((item) => (
                <div key={item.id} onClick={() => setLightboxImg(item)} className="aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer shadow-md">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {lightboxImg && (
        <div className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4" onClick={() => setLightboxImg(null)}>
          <img src={lightboxImg.img} alt={lightboxImg.title} className="max-h-[85vh] rounded-2xl" />
        </div>
      )}

      {siteConfig.layout.showBooking && (
        <section id="agendamento" className="max-w-4xl mx-auto px-4 py-16">
          <h2 className="text-3xl font-serif font-semibold text-center mb-8" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>Agendamento Online</h2>
          <div className={`p-6 sm:p-8 rounded-3xl ${cardCls}`}>
            {bookingSuccess ? (
              <div className="text-center space-y-4">
                <CheckCircle size={40} className="text-emerald-600 mx-auto" />
                <h3 className="font-serif text-2xl font-semibold">Agendamento Confirmado!</h3>
                <button onClick={() => setBookingSuccess(null)} className={`px-6 py-2.5 rounded-full text-sm ${btnRose}`}>Novo Agendamento</button>
              </div>
            ) : (
              <form onSubmit={handlePublicBookingSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <select value={bookingForm.service} onChange={(e) => setBookingForm({ ...bookingForm, service: e.target.value })} className={`rounded-xl px-4 py-3 text-sm border ${inputCls}`}>
                    {siteConfig.services.filter((s) => s.active).map((s) => <option key={s.id} value={s.name}>{s.name} – {formatCurrency(s.price)}</option>)}
                  </select>
                  <input type="date" required min={getISODate(0)} value={bookingForm.date} onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value, time: '' })} className={`rounded-xl px-4 py-3 text-sm border ${inputCls}`} />
                </div>
                <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                  {TIME_SLOTS.map((slot) => {
                    const occupied = occupiedTimesForDate.includes(slot);
                    return (
                      <button key={slot} type="button" disabled={occupied} onClick={() => setBookingForm({ ...bookingForm, time: slot })} className={`py-2 rounded-xl text-xs border ${occupied ? 'opacity-40 line-through' : bookingForm.time === slot ? btnRose : 'cursor-pointer'}`}>
                        {slot}
                      </button>
                    );
                  })}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input type="text" required placeholder="Seu nome" value={bookingForm.name} onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })} className={`rounded-xl px-4 py-3 text-sm border ${inputCls}`} />
                  <input type="tel" required placeholder="WhatsApp" value={bookingForm.phone} onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })} className={`rounded-xl px-4 py-3 text-sm border ${inputCls}`} />
                </div>
                <button type="submit" className={`w-full py-3.5 rounded-xl text-sm ${btnRose}`}>Confirmar Agendamento</button>
              </form>
            )}
          </div>
        </section>
      )}

      {siteConfig.layout.showFooter && (
        <footer id="contato" className={`border-t py-12 ${bgAlt}`}>
          <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6 text-sm">
            <LogoAG dark={darkMode} compact title={siteConfig.info.name} subtitle={siteConfig.info.subtitle} primaryColor={siteConfig.colors.primary} />
            <div className="space-y-1 text-center md:text-left">
              <p className="flex items-center gap-2 justify-center md:justify-start"><MapPin size={15} /> 
{siteConfig.info.location}</p>
              <p className="flex items-center gap-2 justify-center md:justify-start"><Phone size={15} /> {siteConfig.info.phoneDisplay}</p>
            </div>
            <div className="flex gap-3">
              <a href={siteConfig.info.instagramLink} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-full border border-[#C68B72]">Instagram</a>
              <a href={siteConfig.info.whatsappLink} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-full bg-emerald-600 text-white">WhatsApp</a>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
