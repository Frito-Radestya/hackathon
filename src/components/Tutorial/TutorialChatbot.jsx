import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Bot, User, HelpCircle, Sparkles } from 'lucide-react';

const TutorialChatbot = ({ onClose }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      text: 'Halo! 👋 Saya asisten DagangCerdas. Saya siap membantu Anda memahami cara menggunakan aplikasi ini. Silakan tanya apa saja!',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Knowledge base untuk menjawab pertanyaan
  const getResponse = (question) => {
    const q = question.toLowerCase();

    // Greeting
    if (q.match(/halo|hai|hello|hi|selamat/)) {
      return 'Halo! Senang bisa membantu Anda. Ada yang bisa saya bantu tentang DagangCerdas? 😊';
    }

    // Tentang aplikasi
    if (q.match(/apa itu|tentang|fungsi aplikasi|kegunaan/)) {
      return 'DagangCerdas adalah aplikasi asisten bisnis untuk pengusaha ultra-mikro. Aplikasi ini membantu Anda:\n\n✅ Mengelola katalog produk\n✅ Mencatat penjualan\n✅ Tracking stok barang\n✅ Mencatat pembelian dari distributor\n✅ Melihat laporan penjualan\n✅ Mendapat rekomendasi AI\n\nAda fitur spesifik yang ingin Anda pelajari?';
    }

    // Katalog Produk
    if (q.match(/katalog|produk|tambah produk|cara tambah|input produk/)) {
      return '📦 **Cara Mengelola Katalog Produk:**\n\n1. Klik menu "Katalog" di navigasi\n2. Klik tombol "Tambah Produk"\n3. Isi informasi produk:\n   - Nama produk\n   - Kategori\n   - Harga jual\n   - Stok awal\n   - (Opsional) Foto produk\n4. Klik "Simpan Produk"\n\n💡 Tips: Gunakan kamera untuk foto produk agar lebih menarik!\n\nAda yang ingin ditanyakan tentang katalog?';
    }

    // Penjualan
    if (q.match(/penjualan|jual|transaksi|cara jual|input penjualan/)) {
      return '💰 **Cara Mencatat Penjualan:**\n\n1. Klik menu "Asisten Penjualan"\n2. Klik "Tambah Penjualan"\n3. Pilih produk yang terjual\n4. Masukkan jumlah\n5. Sistem akan hitung total otomatis\n6. Klik "Simpan Penjualan"\n\n✨ Stok akan otomatis berkurang!\n\n💡 Tips: Gunakan fitur AI untuk rekomendasi produk yang laku!\n\nAda pertanyaan lain?';
    }

    // Stok Management
    if (q.match(/stok|stock|inventory|kelola stok|manajemen stok/)) {
      return '📊 **Cara Mengelola Stok:**\n\n1. Klik menu "Stok" di navigasi\n2. Lihat status stok semua produk\n3. Untuk adjust stok:\n   - Klik tombol +/- untuk perubahan kecil\n   - Klik "Restok" untuk pembelian besar\n\n🤖 **Fitur AI:**\n- Prediksi stok habis\n- Rekomendasi restok\n- Alert stok menipis\n\n💡 Tips: Cek rekomendasi AI untuk tahu kapan harus restok!\n\nPerlu bantuan lebih lanjut?';
    }

    // Pembelian
    if (q.match(/pembelian|beli|distributor|supplier|restok dari/)) {
      return '🛒 **Cara Mencatat Pembelian:**\n\n1. Klik menu "Pembelian"\n2. Klik "Tambah Pembelian"\n3. Pilih produk yang dibeli\n4. Masukkan nama supplier\n5. Input jumlah dan harga beli\n6. (Opsional) Tambah catatan\n7. Klik "Simpan Pembelian"\n\n✨ Stok akan otomatis bertambah!\n\n💰 **Bonus:** Sistem akan hitung margin profit Anda!\n\nAda yang kurang jelas?';
    }

    // Laporan
    if (q.match(/laporan|report|analisis|statistik|data penjualan/)) {
      return '📈 **Cara Melihat Laporan:**\n\n1. Klik menu "Laporan"\n2. Pilih filter periode:\n   - Per Hari: Pilih tanggal\n   - Per Bulan: Pilih bulan\n   - Per Tahun: Pilih tahun\n3. Lihat statistik:\n   - Total pendapatan\n   - Jumlah transaksi\n   - Produk terlaris\n4. Export data jika perlu\n\n💡 Tips: Gunakan laporan untuk evaluasi bisnis bulanan!\n\nMau tahu lebih detail?';
    }

    // AI Features
    if (q.match(/ai|artificial intelligence|rekomendasi|prediksi|smart/)) {
      return '🤖 **Fitur AI DagangCerdas:**\n\n1. **Rekomendasi Stok:**\n   - Prediksi kapan stok habis\n   - Saran jumlah restok\n   - Alert stok menipis\n\n2. **Analisis Penjualan:**\n   - Produk terlaris\n   - Trend penjualan\n   - Prediksi demand\n\n3. **Asisten Cerdas:**\n   - Tips bisnis\n   - Optimasi harga\n   - Strategi penjualan\n\n💡 Semua otomatis dan real-time!\n\nIngin coba fitur AI?';
    }

    // Camera/Foto
    if (q.match(/kamera|foto|gambar|camera|upload foto/)) {
      return '📸 **Cara Menggunakan Kamera:**\n\n1. Saat tambah produk, klik ikon kamera\n2. Izinkan akses kamera\n3. Ambil foto produk\n4. Crop jika perlu\n5. Simpan\n\n💡 Tips:\n- Foto dengan pencahayaan baik\n- Background bersih\n- Fokus pada produk\n- Foto dari berbagai sudut\n\nFoto bagus = Katalog menarik!\n\nAda pertanyaan lain?';
    }

    // Filter/Search
    if (q.match(/filter|cari|search|pencarian/)) {
      return '🔍 **Cara Menggunakan Filter:**\n\n**Di Laporan:**\n- Pilih tipe filter (Hari/Bulan/Tahun)\n- Pilih periode yang diinginkan\n- Data otomatis terfilter\n\n**Di Pembelian:**\n- Sama seperti laporan\n- Bisa pilih tanggal kapanpun\n\n**Di Katalog:**\n- Gunakan search bar\n- Filter by kategori\n\n💡 Tips: Gunakan filter untuk analisis periode tertentu!\n\nPerlu bantuan filter?';
    }

    // Login/Akun
    if (q.match(/login|akun|daftar|register|password|email/)) {
      return '🔐 **Tentang Akun:**\n\n**Login:**\n- Gunakan email dan password\n- Data tersimpan aman di cloud\n- Bisa akses dari mana saja\n\n**Keamanan:**\n- Password terenkripsi\n- Data pribadi aman\n- Backup otomatis\n\n💡 Tips: Gunakan password yang kuat!\n\nAda masalah dengan akun?';
    }

    // Tips Bisnis
    if (q.match(/tips|saran|advice|strategi|cara sukses/)) {
      return '💡 **Tips Sukses dengan DagangCerdas:**\n\n1. **Catat Semua Transaksi**\n   - Jangan skip penjualan\n   - Input segera setelah transaksi\n\n2. **Monitor Stok Rutin**\n   - Cek dashboard setiap hari\n   - Follow rekomendasi AI\n\n3. **Analisis Laporan**\n   - Review bulanan\n   - Identifikasi produk laris\n   - Adjust strategi\n\n4. **Gunakan Semua Fitur**\n   - Foto produk\n   - Catatan pembelian\n   - Filter laporan\n\n🚀 Konsisten = Sukses!\n\nMau tips spesifik?';
    }

    // Error/Masalah
    if (q.match(/error|masalah|bug|tidak bisa|gagal|rusak/)) {
      return '⚠️ **Troubleshooting:**\n\n**Jika ada masalah:**\n1. Refresh halaman (F5)\n2. Clear cache browser\n3. Coba browser lain\n4. Cek koneksi internet\n\n**Data hilang?**\n- Data tersimpan di localStorage\n- Jangan clear browser data\n- Backup rutin direkomendasikan\n\n💡 Tips: Gunakan browser modern (Chrome/Firefox)\n\nMasih bermasalah? Jelaskan detailnya!';
    }

    // Fitur menu
    if (q.match(/menu|navigasi|fitur|halaman/)) {
      return '🧭 **Menu DagangCerdas:**\n\n1. **Overview** - Dashboard utama\n2. **Katalog** - Kelola produk\n3. **Asisten Penjualan** - Input penjualan\n4. **Pembelian** - Catat pembelian stok\n5. **Stok** - Monitor inventory\n6. **Laporan** - Analisis data\n\n💡 Semua menu ada di header atas!\n\nMau tahu detail menu tertentu?';
    }

    // Harga
    if (q.match(/harga|biaya|gratis|bayar|langganan/)) {
      return '💰 **Tentang Harga:**\n\nDagangCerdas adalah aplikasi GRATIS untuk pengusaha ultra-mikro!\n\n✅ Semua fitur gratis\n✅ Tidak ada biaya tersembunyi\n✅ Tidak ada batas transaksi\n✅ Unlimited products\n\n🎯 Misi kami: Membantu UMKM berkembang!\n\nAda pertanyaan lain?';
    }

    // Thank you
    if (q.match(/terima kasih|thanks|makasih|thx/)) {
      return 'Sama-sama! 😊 Senang bisa membantu. Jangan ragu untuk bertanya lagi kapan saja. Sukses untuk bisnis Anda! 🚀';
    }

    // Bye
    if (q.match(/bye|dadah|sampai jumpa|selesai/)) {
      return 'Sampai jumpa! 👋 Semoga bisnis Anda lancar. Saya selalu siap membantu jika Anda butuh. Sukses selalu! 🌟';
    }

    // Default response
    return '🤔 Hmm, saya belum yakin bagaimana menjawab itu. Tapi saya bisa membantu dengan:\n\n• Cara menggunakan Katalog\n• Cara mencatat Penjualan\n• Cara mengelola Stok\n• Cara mencatat Pembelian\n• Cara melihat Laporan\n• Fitur AI\n• Tips bisnis\n\nCoba tanyakan salah satu topik di atas! 😊';
  };

  const handleSend = () => {
    if (!inputText.trim()) return;

    // Add user message
    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: inputText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const response = getResponse(inputText);
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        text: response,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickQuestions = [
    'Bagaimana cara menambah produk?',
    'Bagaimana cara mencatat penjualan?',
    'Bagaimana cara melihat laporan?',
    'Apa saja fitur AI?'
  ];

  const handleQuickQuestion = (question) => {
    setInputText(question);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4">
      <div className="bg-white rounded-xl sm:rounded-2xl w-full max-w-2xl h-[calc(100vh-1rem)] sm:h-[600px] flex flex-col shadow-2xl">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 sm:p-4 rounded-t-xl sm:rounded-t-2xl flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="bg-white/20 backdrop-blur-sm p-1.5 sm:p-2 rounded-lg flex-shrink-0">
              <Bot className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
            </div>
            <div className="min-w-0">
              <h3 className="text-base sm:text-lg font-bold text-white truncate">Asisten Tutorial</h3>
              <p className="text-xs text-blue-100 hidden sm:block">Tanya apa saja tentang DagangCerdas</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white active:bg-white/20 p-2 rounded-lg transition-colors flex-shrink-0 touch-manipulation"
          >
            <X className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4 bg-gray-50">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${message.type === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                message.type === 'bot' 
                  ? 'bg-gradient-to-br from-blue-500 to-purple-500' 
                  : 'bg-gradient-to-br from-green-500 to-emerald-500'
              }`}>
                {message.type === 'bot' ? (
                  <Bot className="h-5 w-5 text-white" />
                ) : (
                  <User className="h-5 w-5 text-white" />
                )}
              </div>
              <div className={`flex-1 ${message.type === 'user' ? 'flex justify-end' : ''}`}>
                <div className={`inline-block max-w-[80%] p-3 rounded-2xl ${
                  message.type === 'bot'
                    ? 'bg-white shadow-sm border border-gray-200'
                    : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                }`}>
                  <p className="text-sm whitespace-pre-line">{message.text}</p>
                  <p className={`text-xs mt-1 ${
                    message.type === 'bot' ? 'text-gray-400' : 'text-blue-100'
                  }`}>
                    {message.timestamp.toLocaleTimeString('id-ID', { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                <Bot className="h-5 w-5 text-white" />
              </div>
              <div className="bg-white shadow-sm border border-gray-200 p-3 rounded-2xl">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Questions */}
        {messages.length === 1 && (
          <div className="px-4 py-2 border-t border-gray-200 bg-white">
            <p className="text-xs text-gray-600 mb-2 flex items-center gap-1">
              <Sparkles className="h-3 w-3" />
              Pertanyaan cepat:
            </p>
            <div className="flex flex-wrap gap-2">
              {quickQuestions.map((question, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuickQuestion(question)}
                  className="text-xs px-3 py-1.5 bg-blue-50 text-blue-600 rounded-full hover:bg-blue-100 transition-colors"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="p-3 sm:p-4 border-t border-gray-200 bg-white rounded-b-xl sm:rounded-b-2xl flex-shrink-0">
          <div className="flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ketik pertanyaan..."
              className="flex-1 px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleSend}
              disabled={!inputText.trim()}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-2.5 sm:p-3 rounded-xl active:from-blue-700 active:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed touch-manipulation flex-shrink-0"
            >
              <Send className="h-5 w-5" />
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-2 text-center hidden sm:block">
            Tekan Enter untuk kirim • Shift+Enter untuk baris baru
          </p>
        </div>
      </div>
    </div>
  );
};

export default TutorialChatbot;
