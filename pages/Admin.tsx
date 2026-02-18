
import React, { useState, useEffect, useRef } from 'react';
import { 
  Package, ShoppingCart, Users, Plus, 
  Download, FileText, Printer, 
  X, Edit, Trash2, LogOut, 
  Image as ImageIcon, Upload, Loader2, AlertCircle, CheckCircle2,
  RefreshCcw, PlusCircle, MinusCircle, Calculator, Building2, Landmark, History
} from 'lucide-react';
import { MOCK_PRODUCTS } from '../constants.tsx';
import { Product } from '../types.ts';
import { jsPDF } from 'jspdf';
import { subscribeToCollection, addDocument, uploadProductImage } from '../services/firebase.ts';

const Admin: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [activeTab, setActiveTab] = useState('inventory');
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [showProductModal, setShowProductModal] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadedImageUrl, setUploadedImageUrl] = useState('');
  const [formError, setFormError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Manual Invoice State
  const [manualInvoice, setManualInvoice] = useState({
    invoiceNo: `MVS/${new Date().getFullYear()}/${Math.floor(Math.random() * 9000) + 1000}`,
    date: new Date().toISOString().split('T')[0],
    customerName: '',
    customerPhone: '',
    customerAddress: '',
    customerState: 'Andhra Pradesh',
    customerGstin: '',
    items: [{ name: '', hsn: '0301', qty: 1, price: 0, gst: 5 }],
    shipping: 80,
    paymentMode: 'UPI',
    bankDetails: {
      accountName: 'MVS AQUA ENTERPRISES',
      bankName: 'HDFC BANK',
      accountNumber: '50200012345678',
      ifsc: 'HDFC0001234'
    }
  });

  useEffect(() => {
    const checkLogin = localStorage.getItem('mvs_admin_token');
    if (checkLogin) setIsLoggedIn(true);

    const unsubProducts = subscribeToCollection('products', (data) => {
      // Merge with mock data if needed to keep the shop populated for demo
      const merged = [...data, ...MOCK_PRODUCTS.filter(m => !data.find(d => d.sku === m.sku))];
      setProducts(merged);
    });
    const unsubOrders = subscribeToCollection('orders', (data) => {
      setOrders(data);
    });

    return () => {
      unsubProducts();
      unsubOrders();
    };
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginForm.email === 'admin@mvsaqua.com' && loginForm.password === 'admin123') {
      setIsLoggedIn(true);
      localStorage.setItem('mvs_admin_token', 'true');
    } else {
      alert('Access Denied: Invalid Credentials');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('mvs_admin_token');
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setFormError('');
    try {
      const url = await uploadProductImage(file);
      setUploadedImageUrl(url);
    } catch (err) {
      setFormError('Image upload failed. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleAddEditProduct = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError('');
    
    if (!uploadedImageUrl) {
      setFormError('Please upload an item image before saving.');
      return;
    }

    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const productData = {
      name: formData.get('name') as string,
      sku: formData.get('sku') as string,
      category: formData.get('category') as string,
      price: Number(formData.get('price')),
      stock: Number(formData.get('stock')),
      weight: Number(formData.get('weight')),
      description: formData.get('description') as string,
      imageURL: uploadedImageUrl,
      featured: formData.get('featured') === 'on'
    };

    try {
      await addDocument('products', productData);
      setShowProductModal(false);
      setUploadedImageUrl('');
      // Success is handled by subscribeToCollection reactivity
    } catch (err) {
      setFormError('Failed to save product. Check your connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const generatePDFInvoice = (order: any, shouldPrint = false) => {
    const doc = new jsPDF();
    const blue = [0, 51, 102];
    const gold = [218, 165, 32];
    const gray = [100, 100, 100];

    // Header Branding
    doc.setFillColor(blue[0], blue[1], blue[2]);
    doc.rect(0, 0, 210, 50, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(28);
    doc.text('MVS AQUA', 20, 25);
    doc.setFontSize(10);
    doc.text('PREMIUM AQUARIUM LIVESTOCK & EQUIPMENT', 20, 33);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.text('Tirupati, Andhra Pradesh - 517501, India', 20, 39);
    doc.text('GSTIN: 37AAECM1234A1Z1 | PH: +91 98765 43210', 20, 43);

    // Document Title
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('TAX INVOICE', 145, 65);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text(`Invoice No: ${order.invoiceNo}`, 145, 73);
    doc.text(`Date: ${order.date}`, 145, 78);
    doc.text(`Place of Supply: ${order.customerState}`, 145, 83);

    // Bill To
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('BILL TO:', 20, 65);
    doc.setFont('helvetica', 'bold');
    doc.text(order.customerName, 20, 73);
    doc.setFont('helvetica', 'normal');
    doc.text(`Phone: ${order.customerPhone}`, 20, 78);
    if (order.customerGstin) doc.text(`GSTIN: ${order.customerGstin}`, 20, 83);
    doc.text(order.customerAddress, 20, 88, { maxWidth: 80 });

    // Items Table
    doc.setFillColor(245, 245, 245);
    doc.rect(15, 105, 180, 10, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.text('SL', 18, 111);
    doc.text('DESCRIPTION', 28, 111);
    doc.text('HSN', 85, 111);
    doc.text('QTY', 105, 111);
    doc.text('RATE', 125, 111);
    doc.text('GST %', 150, 111);
    doc.text('AMOUNT', 175, 111);

    let y = 122;
    let subtotal = 0;
    let totalGst = 0;

    order.items.forEach((item: any, idx: number) => {
      const amount = item.qty * item.price;
      const gstAmt = (amount * item.gst) / 100;
      subtotal += amount;
      totalGst += gstAmt;

      doc.setFont('helvetica', 'normal');
      doc.text(String(idx + 1), 18, y);
      doc.text(item.name, 28, y);
      doc.text(item.hsn, 85, y);
      doc.text(String(item.qty), 107, y);
      doc.text(item.price.toFixed(2), 125, y);
      doc.text(`${item.gst}%`, 152, y);
      doc.text(amount.toFixed(2), 175, y);
      y += 8;
    });

    const isInterState = order.customerState !== 'Andhra Pradesh';
    const total = subtotal + totalGst + order.shipping;

    // Calculation Breakdown
    y = Math.max(y + 10, 170);
    doc.line(15, y, 195, y);
    y += 10;
    
    doc.setFontSize(9);
    doc.text('Subtotal:', 140, y);
    doc.text(subtotal.toFixed(2), 175, y);
    y += 7;

    if (isInterState) {
      doc.text('IGST:', 140, y);
      doc.text(totalGst.toFixed(2), 175, y);
    } else {
      doc.text('CGST (9%):', 140, y);
      doc.text((totalGst / 2).toFixed(2), 175, y);
      y += 7;
      doc.text('SGST (9%):', 140, y);
      doc.text((totalGst / 2).toFixed(2), 175, y);
    }
    
    y += 7;
    doc.text('Shipping:', 140, y);
    doc.text(order.shipping.toFixed(2), 175, y);
    
    y += 10;
    doc.setFillColor(blue[0], blue[1], blue[2]);
    doc.rect(135, y - 6, 60, 10, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text('GRAND TOTAL:', 140, y);
    doc.text(`INR ${total.toFixed(2)}`, 190, y, { align: 'right' });

    // Bank Details Section
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'bold');
    doc.text('BANK DETAILS FOR NEFT/IMPS:', 20, 200);
    doc.setFont('helvetica', 'normal');
    doc.text(`A/C Name: ${order.bankDetails.accountName}`, 20, 205);
    doc.text(`Bank: ${order.bankDetails.bankName}`, 20, 210);
    doc.text(`A/C No: ${order.bankDetails.accountNumber}`, 20, 215);
    doc.text(`IFSC: ${order.bankDetails.ifsc}`, 20, 220);

    // Terms & Conditions
    doc.setFontSize(7);
    doc.setTextColor(gray[0], gray[1], gray[2]);
    doc.text('Terms & Conditions:', 20, 240);
    doc.text('1. All livestock is quarantined for 14 days before dispatch.', 20, 244);
    doc.text('2. NO REFUND will be entertained without a continuous unboxing video from packet opening.', 20, 248);
    doc.text('3. Live arrival guarantee applies only to 1-day transit areas.', 20, 252);
    doc.text('4. This is a system generated invoice and requires no physical signature.', 20, 256);

    // Signature Area
    doc.setTextColor(0,0,0);
    doc.setFont('helvetica', 'bold');
    doc.text('For MVS AQUA ENTERPRISES', 145, 240);
    doc.rect(145, 245, 45, 20); // Signature box
    doc.setFontSize(6);
    doc.text('Authorized Signatory', 158, 268);

    if (shouldPrint) {
      doc.autoPrint();
      window.open(doc.output('bloburl'), '_blank');
    } else {
      doc.save(`${order.invoiceNo.replace(/\//g, '_')}.pdf`);
    }
  };

  const updateInvoiceItem = (index: number, field: string, value: any) => {
    const newItems = [...manualInvoice.items];
    newItems[index] = { ...newItems[index], [field]: value };
    setManualInvoice({ ...manualInvoice, items: newItems });
  };

  const selectProductToItem = (index: number, p: Product) => {
    const newItems = [...manualInvoice.items];
    newItems[index] = { 
      ...newItems[index], 
      name: p.name, 
      price: p.price, 
      hsn: p.category === 'Livestock' ? '0301' : (p.category === 'Plants' ? '0602' : '8421')
    };
    setManualInvoice({ ...manualInvoice, items: newItems });
  };

  const calculateSubtotal = () => manualInvoice.items.reduce((s, i) => s + (i.qty * i.price), 0);
  const calculateGst = () => manualInvoice.items.reduce((s, i) => s + ((i.qty * i.price) * i.gst / 100), 0);

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#003366] dark:bg-[#020617] flex items-center justify-center p-4">
        <form onSubmit={handleLogin} className="bg-white dark:bg-[#1e293b] rounded-[40px] p-12 shadow-2xl w-full max-w-md animate-in zoom-in duration-500">
          <div className="text-center mb-10">
            <Users className="w-12 h-12 text-[#003366] dark:text-[#FFD700] mx-auto mb-4" />
            <h2 className="text-2xl font-black text-[#003366] dark:text-[#FFD700]">HQ Management</h2>
          </div>
          <div className="space-y-4">
            <input 
              type="email" 
              placeholder="admin@mvsaqua.com" 
              className="w-full bg-gray-50 dark:bg-slate-800 px-6 py-4 rounded-2xl border-none font-bold text-[#003366] dark:text-white"
              onChange={e => setLoginForm({...loginForm, email: e.target.value})}
            />
            <input 
              type="password" 
              placeholder="••••••••" 
              className="w-full bg-gray-50 dark:bg-slate-800 px-6 py-4 rounded-2xl border-none font-bold text-[#003366] dark:text-white"
              onChange={e => setLoginForm({...loginForm, password: e.target.value})}
            />
            <button type="submit" className="w-full bg-[#FFD700] text-[#003366] py-5 rounded-2xl font-black uppercase tracking-widest shadow-xl mt-6">
              Enter Terminal
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0f172a] flex transition-colors">
      <aside className="w-20 lg:w-64 bg-white dark:bg-[#020617] border-r border-gray-100 dark:border-slate-800 flex flex-col sticky top-20 h-[calc(100vh-80px)]">
        <div className="p-4 lg:p-8 flex-1">
          <nav className="space-y-2">
            {[
              { id: 'inventory', icon: Package, label: 'Stock' },
              { id: 'orders', icon: ShoppingCart, label: 'Orders' },
              { id: 'invoice-gen', icon: FileText, label: 'Billing' },
            ].map(item => (
              <button 
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-center lg:justify-start space-x-0 lg:space-x-3 p-4 lg:px-5 lg:py-4 rounded-2xl transition-all ${
                  activeTab === item.id ? 'bg-[#003366] text-white shadow-lg' : 'text-gray-400 dark:text-slate-500 hover:bg-gray-50 dark:hover:bg-white/5'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="hidden lg:block font-bold text-sm">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
        <button onClick={handleLogout} className="p-8 text-red-500 flex justify-center lg:justify-start items-center gap-3">
          <LogOut className="w-5 h-5" />
          <span className="hidden lg:block font-black text-xs uppercase tracking-widest">Exit</span>
        </button>
      </aside>

      <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
        {activeTab === 'inventory' && (
          <div className="max-w-6xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-black text-[#003366] dark:text-[#FFD700]">Inventory Registry</h1>
                <div className="flex items-center gap-1.5 mt-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Global Live Feed Active</span>
                </div>
              </div>
              <button 
                onClick={() => { setUploadedImageUrl(''); setFormError(''); setShowProductModal(true); }}
                className="bg-[#003366] dark:bg-blue-600 text-[#FFD700] dark:text-white px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest flex items-center gap-2 shadow-lg hover:scale-105 active:scale-95 transition-all"
              >
                <Plus className="w-4 h-4" /> Add New Item
              </button>
            </div>
            <div className="bg-white dark:bg-[#1e293b] rounded-[32px] border border-gray-100 dark:border-slate-800 overflow-hidden shadow-sm">
              <table className="w-full text-left">
                <thead className="bg-gray-50 dark:bg-slate-800/50 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  <tr>
                    <th className="px-6 py-4 border-b border-gray-100 dark:border-slate-700">Item Details</th>
                    <th className="px-6 py-4 border-b border-gray-100 dark:border-slate-700">SKU Code</th>
                    <th className="px-6 py-4 border-b border-gray-100 dark:border-slate-700">Stock Status</th>
                    <th className="px-6 py-4 border-b border-gray-100 dark:border-slate-700">Price (₹)</th>
                    <th className="px-6 py-4 border-b border-gray-100 dark:border-slate-700 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 dark:divide-slate-800">
                  {products.map(p => (
                    <tr key={p.id} className="hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors group">
                      <td className="px-6 py-3 flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg overflow-hidden bg-gray-100 dark:bg-slate-900 shadow-sm">
                          <img src={p.imageURL} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                        </div>
                        <div>
                          <p className="font-bold text-[#003366] dark:text-slate-100 text-sm leading-tight">{p.name}</p>
                          <p className="text-[9px] uppercase font-black text-gray-400 tracking-widest">{p.category}</p>
                        </div>
                      </td>
                      <td className="px-6 py-3 font-mono text-xs text-gray-400 uppercase tracking-widest">{p.sku}</td>
                      <td className="px-6 py-3">
                        <div className="flex items-center gap-2">
                          <span className={`w-1.5 h-1.5 rounded-full ${p.stock < 10 ? 'bg-red-500 animate-pulse' : 'bg-green-500'}`}></span>
                          <span className={`text-xs font-black ${p.stock < 10 ? 'text-red-500' : 'text-[#003366] dark:text-slate-300'}`}>{p.stock}</span>
                        </div>
                      </td>
                      <td className="px-6 py-3 font-black text-sm text-[#003366] dark:text-[#FFD700]">₹{p.price.toLocaleString()}</td>
                      <td className="px-6 py-3 text-right">
                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all">
                          <button className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg"><Edit className="w-4 h-4" /></button>
                          <button className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="max-w-6xl mx-auto space-y-6">
            <h1 className="text-2xl font-black text-[#003366] dark:text-[#FFD700]">Live Order Stream</h1>
            <div className="bg-white dark:bg-[#1e293b] rounded-[32px] border border-gray-100 dark:border-slate-800 overflow-hidden shadow-sm">
               <table className="w-full text-left">
                <thead className="bg-gray-50 dark:bg-slate-800/50 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  <tr>
                    <th className="px-6 py-4">Transaction ID</th>
                    <th className="px-6 py-4">Customer</th>
                    <th className="px-6 py-4">Amount (₹)</th>
                    <th className="px-6 py-4 text-right">Fulfillment</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 dark:divide-slate-800">
                  {orders.length > 0 ? orders.map(o => (
                    <tr key={o.id} className="hover:bg-gray-50/50 dark:hover:bg-white/5">
                      <td className="px-6 py-4 font-black text-xs text-[#003366] dark:text-slate-300">#{o.id.slice(0, 8).toUpperCase()}</td>
                      <td className="px-6 py-4">
                        <p className="text-xs font-bold text-gray-600 dark:text-slate-400">{o.customerName}</p>
                        <p className="text-[9px] text-gray-400 font-bold uppercase">{o.customerPhone}</p>
                      </td>
                      <td className="px-6 py-4 font-black text-sm text-[#003366] dark:text-[#FFD700]">₹{o.total.toLocaleString()}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button onClick={() => generatePDFInvoice(o, false)} className="p-2.5 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-xl hover:bg-blue-100 shadow-sm" title="Download PDF">
                            <Download className="w-4 h-4" />
                          </button>
                          <button onClick={() => generatePDFInvoice(o, true)} className="p-2.5 bg-gray-50 dark:bg-slate-700 text-gray-600 dark:text-slate-300 rounded-xl hover:bg-gray-100 shadow-sm" title="Print Invoice">
                            <Printer className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )) : (
                    <tr><td colSpan={4} className="p-20 text-center text-gray-300 font-black uppercase tracking-widest text-[10px]">No active orders to track</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'invoice-gen' && (
          <div className="max-w-5xl mx-auto space-y-8 pb-20">
            <div className="bg-white dark:bg-[#1e293b] p-10 rounded-[40px] shadow-2xl border border-gray-100 dark:border-slate-800">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
                <div className="flex items-center gap-5">
                  <div className="p-5 bg-[#003366] dark:bg-blue-600 rounded-3xl text-white shadow-xl shadow-blue-900/20">
                    <FileText className="w-8 h-8" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-black text-[#003366] dark:text-white tracking-tight uppercase">Manual Billing</h1>
                    <p className="text-gray-400 font-bold text-[10px] uppercase tracking-widest mt-1 flex items-center gap-2">
                      <Calculator className="w-3 h-3" /> GST Compliant Professional Invoice
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-end text-right">
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Invoice Number</span>
                  <input 
                    className="bg-gray-50 dark:bg-slate-800 p-2 text-right font-mono text-sm font-bold text-[#003366] dark:text-white border-none focus:ring-0 rounded-lg" 
                    value={manualInvoice.invoiceNo}
                    onChange={e => setManualInvoice({...manualInvoice, invoiceNo: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
                {/* Seller Info (Hardcoded/Store Config) */}
                <div className="p-6 bg-blue-50/50 dark:bg-blue-900/10 rounded-[32px] border border-blue-100/50 dark:border-blue-900/20">
                  <h3 className="text-[10px] font-black text-[#003366] dark:text-blue-400 uppercase tracking-[0.3em] mb-4 flex items-center gap-2">
                    <Building2 className="w-3.5 h-3.5" /> Seller Details
                  </h3>
                  <div className="space-y-1">
                    <p className="font-black text-[#003366] dark:text-white text-sm">MVS AQUA ENTERPRISES</p>
                    <p className="text-[10px] font-bold text-gray-500 uppercase">Tirupati, Andhra Pradesh - 517501</p>
                    <p className="text-[10px] font-bold text-gray-500 uppercase">GSTIN: 37AAECM1234A1Z1</p>
                  </div>
                </div>

                {/* Buyer Info */}
                <div className="p-6 bg-gray-50 dark:bg-slate-800/50 rounded-[32px] border border-gray-100 dark:border-slate-800">
                  <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-4 flex items-center gap-2">
                    <Users className="w-3.5 h-3.5" /> Billing To
                  </h3>
                  <div className="space-y-4">
                    <input 
                      placeholder="Customer Name" 
                      className="w-full bg-white dark:bg-slate-900 px-4 py-3 rounded-xl border border-gray-100 dark:border-slate-700 font-bold text-sm text-[#003366] dark:text-white"
                      value={manualInvoice.customerName}
                      onChange={e => setManualInvoice({...manualInvoice, customerName: e.target.value})}
                    />
                    <div className="grid grid-cols-2 gap-3">
                       <input 
                        placeholder="Phone / WhatsApp" 
                        className="w-full bg-white dark:bg-slate-900 px-4 py-3 rounded-xl border border-gray-100 dark:border-slate-700 text-sm font-bold text-[#003366] dark:text-white" 
                        value={manualInvoice.customerPhone}
                        onChange={e => setManualInvoice({...manualInvoice, customerPhone: e.target.value})}
                      />
                      <select 
                        className="w-full bg-white dark:bg-slate-900 px-4 py-3 rounded-xl border border-gray-100 dark:border-slate-700 text-sm font-bold text-[#003366] dark:text-white"
                        value={manualInvoice.customerState}
                        onChange={e => setManualInvoice({...manualInvoice, customerState: e.target.value})}
                      >
                        {['Andhra Pradesh', 'Telangana', 'Tamil Nadu', 'Karnataka', 'Kerala', 'Maharashtra', 'Delhi', 'Other'].map(s => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Line Items Table UI */}
              <div className="space-y-4 mb-12">
                <div className="flex items-center justify-between px-2">
                  <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">Line Items Registry</h3>
                  <button 
                    onClick={() => setManualInvoice({...manualInvoice, items: [...manualInvoice.items, { name: '', hsn: '0301', qty: 1, price: 0, gst: 18 }]})}
                    className="text-[#003366] dark:text-[#FFD700] font-black text-[10px] uppercase tracking-widest flex items-center gap-2 bg-blue-50 dark:bg-blue-900/20 px-4 py-2 rounded-xl transition-all hover:scale-105 active:scale-95"
                  >
                    <PlusCircle className="w-4 h-4" /> Add Line
                  </button>
                </div>

                <div className="space-y-3">
                  {manualInvoice.items.map((item, idx) => (
                    <div key={idx} className="bg-gray-50 dark:bg-slate-900 p-5 rounded-[28px] border border-gray-100 dark:border-slate-800 flex flex-col lg:flex-row gap-4 group animate-in slide-in-from-left duration-300">
                      <div className="flex-1 space-y-1">
                        <label className="text-[8px] font-black text-gray-300 dark:text-slate-600 uppercase tracking-widest ml-1">Product Description</label>
                        <div className="relative">
                          <input 
                            placeholder="Type to search or select item..." 
                            className="w-full bg-white dark:bg-slate-800 p-3 rounded-xl border border-gray-100 dark:border-slate-700 text-xs font-bold text-[#003366] dark:text-white"
                            value={item.name}
                            onChange={e => updateInvoiceItem(idx, 'name', e.target.value)}
                          />
                          {/* Mini Search Overlay for existing items */}
                          {item.name.length > 2 && !products.find(p => p.name === item.name) && (
                            <div className="absolute top-full left-0 right-0 z-10 mt-1 bg-white dark:bg-slate-800 shadow-2xl rounded-xl border border-gray-100 dark:border-slate-700 max-h-40 overflow-y-auto">
                              {products.filter(p => p.name.toLowerCase().includes(item.name.toLowerCase())).map(p => (
                                <button key={p.id} onClick={() => selectProductToItem(idx, p)} className="w-full text-left px-4 py-2 hover:bg-gray-50 dark:hover:bg-slate-700 text-xs font-bold flex items-center gap-3">
                                  <img src={p.imageURL} className="w-6 h-6 rounded object-cover" />
                                  <span>{p.name} - ₹{p.price}</span>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="grid grid-cols-4 gap-3 flex-[1.5]">
                        <div className="space-y-1">
                          <label className="text-[8px] font-black text-gray-300 dark:text-slate-600 uppercase tracking-widest ml-1">HSN</label>
                          <input className="w-full bg-white dark:bg-slate-800 p-3 rounded-xl border border-gray-100 dark:border-slate-700 text-xs font-mono font-bold text-[#003366] dark:text-white" value={item.hsn} onChange={e => updateInvoiceItem(idx, 'hsn', e.target.value)} />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[8px] font-black text-gray-300 dark:text-slate-600 uppercase tracking-widest ml-1">Qty</label>
                          <input type="number" className="w-full bg-white dark:bg-slate-800 p-3 rounded-xl border border-gray-100 dark:border-slate-700 text-xs font-bold text-[#003366] dark:text-white" value={item.qty} onChange={e => updateInvoiceItem(idx, 'qty', parseInt(e.target.value) || 0)} />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[8px] font-black text-gray-300 dark:text-slate-600 uppercase tracking-widest ml-1">Rate (₹)</label>
                          <input type="number" className="w-full bg-white dark:bg-slate-800 p-3 rounded-xl border border-gray-100 dark:border-slate-700 text-xs font-bold text-[#003366] dark:text-white" value={item.price} onChange={e => updateInvoiceItem(idx, 'price', parseFloat(e.target.value) || 0)} />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[8px] font-black text-gray-300 dark:text-slate-600 uppercase tracking-widest ml-1">GST %</label>
                          <select className="w-full bg-white dark:bg-slate-800 p-3 rounded-xl border border-gray-100 dark:border-slate-700 text-xs font-bold text-[#003366] dark:text-white" value={item.gst} onChange={e => updateInvoiceItem(idx, 'gst', parseInt(e.target.value))}>
                            {[0, 5, 12, 18, 28].map(g => <option key={g} value={g}>{g}%</option>)}
                          </select>
                        </div>
                      </div>
                      <div className="flex items-end justify-between lg:justify-end gap-4 pb-1">
                         <div className="text-right">
                           <p className="text-[8px] font-black text-gray-300 dark:text-slate-600 uppercase tracking-widest mb-1">Row Total</p>
                           <p className="font-black text-[#003366] dark:text-white text-xs">₹{(item.qty * item.price * (1 + item.gst / 100)).toFixed(2)}</p>
                         </div>
                         <button onClick={() => setManualInvoice({...manualInvoice, items: manualInvoice.items.filter((_, i) => i !== idx)})} className="p-3 text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-2xl transition-all">
                           <MinusCircle className="w-5 h-5" />
                         </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Totals & Grand Summary */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="p-8 bg-gray-50 dark:bg-slate-800/30 rounded-[40px] border border-gray-100 dark:border-slate-800 space-y-6">
                   <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] flex items-center gap-2">
                     <Landmark className="w-3.5 h-3.5" /> Payments & Bank
                   </h3>
                   <div className="space-y-3">
                     <div className="grid grid-cols-2 gap-3">
                       <input value={manualInvoice.paymentMode} onChange={e => setManualInvoice({...manualInvoice, paymentMode: e.target.value})} className="w-full bg-white dark:bg-slate-800 p-3 rounded-xl text-xs font-bold text-[#003366] dark:text-white border-gray-100 dark:border-slate-700" placeholder="UPI / NEFT" />
                       <input type="number" value={manualInvoice.shipping} onChange={e => setManualInvoice({...manualInvoice, shipping: parseInt(e.target.value) || 0})} className="w-full bg-white dark:bg-slate-800 p-3 rounded-xl text-xs font-bold text-[#003366] dark:text-white border-gray-100 dark:border-slate-700" placeholder="Shipping (₹)" />
                     </div>
                     <p className="text-[8px] font-black text-gray-300 uppercase tracking-widest mt-4">Bank Registry (Included in PDF)</p>
                     <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl text-[10px] font-bold text-gray-500 space-y-1">
                        <p>A/C: {manualInvoice.bankDetails.accountName}</p>
                        <p>No: {manualInvoice.bankDetails.accountNumber} | IFSC: {manualInvoice.bankDetails.ifsc}</p>
                     </div>
                   </div>
                </div>

                <div className="p-8 bg-[#003366] dark:bg-blue-600 rounded-[40px] text-white shadow-2xl shadow-blue-900/40 space-y-6 flex flex-col justify-center">
                   <div className="flex justify-between items-center text-blue-200 uppercase tracking-[0.2em] text-[10px] font-black">
                     <span>Subtotal (Net)</span>
                     <span>₹{calculateSubtotal().toFixed(2)}</span>
                   </div>
                   <div className="flex justify-between items-center text-blue-200 uppercase tracking-[0.2em] text-[10px] font-black">
                     <span>Estimated GST</span>
                     <span>₹{calculateGst().toFixed(2)}</span>
                   </div>
                   <div className="flex justify-between items-center text-blue-200 uppercase tracking-[0.2em] text-[10px] font-black pb-4 border-b border-white/10">
                     <span>Shipping Charges</span>
                     <span>₹{manualInvoice.shipping.toFixed(2)}</span>
                   </div>
                   <div className="flex justify-between items-end">
                      <div className="text-left">
                        <p className="text-[9px] font-black uppercase tracking-[0.3em] text-blue-300/80 mb-1">Grand Payable</p>
                        <p className="text-4xl font-black text-[#FFD700]">₹{(calculateSubtotal() + calculateGst() + manualInvoice.shipping).toFixed(2)}</p>
                      </div>
                      <Calculator className="w-10 h-10 text-white/10" />
                   </div>
                </div>
              </div>
              
              <div className="pt-10 flex flex-wrap gap-4">
                <button 
                  onClick={() => generatePDFInvoice(manualInvoice, false)}
                  className="flex-1 bg-white dark:bg-slate-800 border-2 border-gray-100 dark:border-slate-700 text-[#003366] dark:text-white py-6 rounded-3xl font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl hover:bg-gray-50 dark:hover:bg-slate-700 transition-all active:scale-95 min-w-[200px]"
                >
                  <Download className="w-5 h-5" /> Download Invoice
                </button>
                <button 
                  onClick={() => generatePDFInvoice(manualInvoice, true)}
                  className="flex-1 bg-[#FFD700] text-[#003366] py-6 rounded-3xl font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl hover:scale-[1.02] transition-all active:scale-95 min-w-[200px]"
                >
                  <Printer className="w-5 h-5" /> Print Tax Receipt
                </button>
              </div>
            </div>

            {/* Billing History / Quick Actions */}
            <div className="max-w-xl bg-white dark:bg-[#1e293b] p-8 rounded-[40px] shadow-sm border border-gray-100 dark:border-slate-800">
               <div className="flex items-center gap-3 mb-6">
                 <History className="w-5 h-5 text-gray-400" />
                 <h3 className="font-black text-[#003366] dark:text-white uppercase tracking-widest text-xs">Recent Billing Session</h3>
               </div>
               <p className="text-xs text-gray-400 font-bold leading-relaxed mb-6">Invoices generated here are tax-compliant and should match your physical bank deposits. Ensure State selection is correct for GST IGST/CGST auto-detection.</p>
               <button onClick={() => setManualInvoice({...manualInvoice, items: [{ name: '', hsn: '0301', qty: 1, price: 0, gst: 18 }], customerName: '', customerPhone: '', customerAddress: ''})} className="text-[10px] font-black text-red-500 uppercase tracking-widest hover:underline">Reset Form & Clear Data</button>
            </div>
          </div>
        )}
      </main>

      {/* Product Entry Modal */}
      {showProductModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white dark:bg-[#1e293b] rounded-[40px] shadow-2xl w-full max-w-xl max-h-[95vh] overflow-y-auto p-10 relative">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h3 className="text-2xl font-black text-[#003366] dark:text-slate-100">New Stock Entry</h3>
                <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mt-1">Updates catalog globally instantly</p>
              </div>
              <button onClick={() => setShowProductModal(false)} className="p-3 hover:bg-gray-100 dark:hover:bg-white/5 rounded-full transition-colors">
                <X className="w-7 h-7 text-gray-400" />
              </button>
            </div>

            {formError && (
              <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-2xl border border-red-100 dark:border-red-900/50 flex items-center gap-3 text-sm font-bold animate-in slide-in-from-top duration-300">
                <AlertCircle className="w-5 h-5" />
                {formError}
              </div>
            )}

            <form onSubmit={handleAddEditProduct} className="space-y-6">
              <div 
                className={`relative flex flex-col items-center justify-center p-8 rounded-[32px] border-2 border-dashed transition-all group cursor-pointer
                  ${uploadedImageUrl ? 'bg-white dark:bg-slate-900 border-green-500/30' : 'bg-gray-50 dark:bg-slate-800/50 border-gray-200 dark:border-slate-700 hover:border-blue-500/30'}
                `}
                onClick={() => fileInputRef.current?.click()}
              >
                {uploadedImageUrl ? (
                  <div className="relative group">
                    <img src={uploadedImageUrl} className="w-40 h-40 rounded-3xl object-cover mb-2 shadow-2xl border-4 border-white dark:border-slate-800" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 rounded-3xl">
                      <RefreshCcw className="w-8 h-8 text-white animate-spin-slow" />
                    </div>
                  </div>
                ) : (
                  <div className="text-center">
                    <div className={`p-5 rounded-2xl mx-auto mb-4 inline-block ${isUploading ? 'bg-blue-50 text-blue-600 animate-pulse' : 'bg-gray-100 dark:bg-slate-700 text-gray-400 group-hover:text-blue-500'}`}>
                      {isUploading ? <Loader2 className="w-8 h-8 animate-spin" /> : <ImageIcon className="w-8 h-8" />}
                    </div>
                    <p className="text-xs font-black text-gray-400 uppercase tracking-widest">
                      {isUploading ? 'Uploading Stock Photo...' : 'Sync Stock Photo'}
                    </p>
                  </div>
                )}
                <input type="file" accept="image/*" className="hidden" ref={fileInputRef} onChange={handleImageUpload} disabled={isUploading} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <input name="name" placeholder="Item Name" required className="bg-gray-50 dark:bg-slate-800/50 p-4 rounded-2xl border-none font-bold text-sm text-[#003366] dark:text-white" />
                <input name="sku" placeholder="SKU Code" required className="bg-gray-50 dark:bg-slate-800/50 p-4 rounded-2xl border-none text-sm font-mono tracking-widest text-[#003366] dark:text-white" />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <input name="price" type="number" placeholder="Price" required className="bg-gray-50 dark:bg-slate-800/50 p-4 rounded-2xl border-none font-black text-sm text-[#003366] dark:text-white" />
                <input name="stock" type="number" placeholder="Stock" required className="bg-gray-50 dark:bg-slate-800/50 p-4 rounded-2xl border-none text-sm font-black text-[#003366] dark:text-white" />
                <input name="weight" type="number" step="0.01" placeholder="Wt(kg)" required className="bg-gray-50 dark:bg-slate-800/50 p-4 rounded-2xl border-none text-sm font-black text-[#003366] dark:text-white" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <select name="category" className="bg-gray-50 dark:bg-slate-800/50 p-4 rounded-2xl border-none text-sm font-black text-[#003366] dark:text-white">
                  {['Livestock', 'Plants', 'Equipment', 'Substrate', 'Accessories'].map(c => <option key={c}>{c}</option>)}
                </select>
                <div className="flex items-center gap-4 px-6 bg-yellow-50 dark:bg-yellow-900/10 rounded-2xl border border-yellow-100 dark:border-yellow-900/30">
                  <input name="featured" type="checkbox" id="featured" className="w-6 h-6 rounded-lg text-[#003366] border-none focus:ring-[#003366]" />
                  <label htmlFor="featured" className="text-[10px] font-black text-[#003366] dark:text-[#FFD700] uppercase tracking-[0.2em] cursor-pointer select-none">Promote on Home</label>
                </div>
              </div>

              <textarea name="description" rows={3} required placeholder="Detailed Description..." className="w-full bg-gray-50 dark:bg-slate-800/50 p-5 rounded-[24px] border-none text-sm font-medium text-gray-600 dark:text-slate-200"></textarea>

              <button type="submit" disabled={isUploading || isSubmitting} className="w-full bg-[#003366] dark:bg-blue-600 text-[#FFD700] dark:text-white py-6 rounded-3xl font-black uppercase tracking-[0.3em] text-xs shadow-2xl hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50">
                {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : 'Deploy Globally Now'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
