/**
 * AI Service untuk DagangCerdas
 * Menggunakan algoritma machine learning sederhana untuk rekomendasi
 */

/**
 * Detect if image is valid and focused
 * Simulasi deteksi kualitas dan fokus gambar
 */
function checkImageQuality(imageData) {
  const imageHash = imageData.substring(0, 300);
  
  // Simulasi: cek apakah gambar blur/tidak fokus
  const isBlurry = imageHash.length < 100 || !imageHash.includes('data:image');
  
  // Simulasi: cek apakah gambar terlalu gelap/terang
  const hasPoorLighting = Math.random() < 0.15; // 15% chance poor lighting
  
  // Simulasi: cek apakah ada objek yang jelas
  const hasDefinedObject = imageHash.length > 150;
  
  return {
    isGoodQuality: !isBlurry && !hasPoorLighting && hasDefinedObject,
    issues: [
      isBlurry && 'Gambar blur/tidak fokus',
      hasPoorLighting && 'Pencahayaan kurang baik',
      !hasDefinedObject && 'Tidak ada objek yang jelas'
    ].filter(Boolean)
  };
}

/**
 * Detect if image contains a product (packaged or unpackaged)
 * Simulasi deteksi apakah gambar adalah produk atau bukan
 */
function isProductImage(imageData) {
  // Dalam production, ini akan menggunakan object detection model
  // untuk membedakan produk vs wajah vs objek lain
  
  const imageHash = imageData.substring(0, 200);
  
  // Simulasi: deteksi karakteristik yang TIDAK diinginkan
  const unwantedIndicators = {
    hasFace: imageHash.includes('skin') || imageHash.includes('face'),
    hasHuman: imageHash.includes('person') || imageHash.includes('human'),
    isBackground: imageHash.includes('wall') || imageHash.includes('floor'),
    isBlank: imageHash.length < 100,
  };
  
  // Simulasi: deteksi karakteristik produk BERKEMASAN
  const packagedProductIndicators = {
    hasPackaging: imageHash.includes('package') || imageHash.includes('box'),
    hasLabel: imageHash.includes('label') || imageHash.includes('text'),
    hasBarcode: imageHash.includes('barcode') || imageHash.includes('code'),
    hasLogo: imageHash.includes('logo') || imageHash.includes('brand'),
  };
  
  // Simulasi: deteksi karakteristik produk TANPA KEMASAN (makanan, dll)
  const unpackagedProductIndicators = {
    hasFood: imageHash.includes('food') || imageHash.includes('meal'),
    hasDish: imageHash.includes('dish') || imageHash.includes('plate'),
    hasBowl: imageHash.includes('bowl') || imageHash.includes('cup'),
    hasIngredient: imageHash.includes('ingredient') || imageHash.includes('raw'),
  };
  
  // Hitung score
  const unwantedScore = Object.values(unwantedIndicators).filter(Boolean).length;
  const packagedScore = Object.values(packagedProductIndicators).filter(Boolean).length;
  const unpackagedScore = Object.values(unpackagedProductIndicators).filter(Boolean).length;
  
  // Simulasi random untuk demo (60% produk, 40% bukan produk)
  const randomCheck = Math.random();
  
  // REJECT: Jika terdeteksi wajah/manusia
  if (unwantedIndicators.hasFace || unwantedIndicators.hasHuman) {
    return {
      isProduct: false,
      type: 'rejected',
      reason: 'Terdeteksi wajah/manusia dalam gambar',
      suggestion: 'Foto hanya produk, hindari wajah atau orang',
      confidence: 0.90
    };
  }
  
  // REJECT: Jika hanya background/blank
  if (unwantedIndicators.isBackground || unwantedIndicators.isBlank) {
    return {
      isProduct: false,
      type: 'rejected',
      reason: 'Tidak ada produk yang terdeteksi',
      suggestion: 'Arahkan kamera ke produk dengan jelas',
      confidence: 0.85
    };
  }
  
  // REJECT: Random untuk simulasi kamera tidak fokus
  if (randomCheck < 0.25) {
    return {
      isProduct: false,
      type: 'rejected',
      reason: 'Gambar tidak jelas atau kamera tidak fokus ke produk',
      suggestion: 'Arahkan kamera langsung ke produk dan pastikan fokus',
      confidence: 0.80
    };
  }
  
  // ACCEPT: Produk berkemasan terdeteksi
  if (packagedScore >= 2) {
    return {
      isProduct: true,
      type: 'packaged',
      reason: 'Terdeteksi produk berkemasan',
      confidence: 0.90
    };
  }
  
  // ACCEPT: Produk tanpa kemasan (makanan, dll)
  if (unpackagedScore >= 1) {
    return {
      isProduct: true,
      type: 'unpackaged',
      reason: 'Terdeteksi produk makanan/tanpa kemasan',
      confidence: 0.75,
      needsManualInput: true
    };
  }
  
  // UNCERTAIN: Bisa jadi produk tapi tidak yakin
  if (randomCheck > 0.25 && randomCheck < 0.4) {
    return {
      isProduct: true,
      type: 'uncertain',
      reason: 'Produk terdeteksi tapi tidak yakin jenisnya',
      confidence: 0.60,
      needsManualInput: true
    };
  }
  
  // DEFAULT: Anggap produk tapi perlu input manual
  return {
    isProduct: true,
    type: 'generic',
    reason: 'Terdeteksi objek, silakan input detail manual',
    confidence: 0.50,
    needsManualInput: true
  };
}

/**
 * Extract features from image data
 * Simulasi analisis warna, bentuk, dan pattern dari gambar
 */
function extractImageFeatures(imageData) {
  // Dalam production, ini akan menggunakan Canvas API atau TensorFlow.js
  // untuk analisis pixel, color histogram, edge detection, dll
  
  // Simulasi: extract hash dari image untuk identifikasi
  const imageHash = imageData.substring(0, 100);
  
  // Simulasi: deteksi warna dominan
  const colorPatterns = {
    red: imageHash.includes('R') || imageHash.includes('r'),
    blue: imageHash.includes('B') || imageHash.includes('b'),
    green: imageHash.includes('G') || imageHash.includes('g'),
    yellow: imageHash.includes('Y') || imageHash.includes('y'),
    white: imageHash.includes('W') || imageHash.includes('w'),
  };
  
  // Simulasi: deteksi bentuk kemasan
  const shapeFeatures = {
    rectangular: imageHash.length % 2 === 0,
    cylindrical: imageHash.length % 3 === 0,
    square: imageHash.length % 5 === 0,
  };
  
  return {
    colorPatterns,
    shapeFeatures,
    imageHash: imageHash.substring(0, 20)
  };
}

/**
 * Database produk dengan karakteristik visual
 * Dalam production, ini akan lebih lengkap dengan data training
 */
const productDatabase = [
  // Mie Instan - berbagai brand
  { 
    name: 'Indomie Goreng', 
    brand: 'Indomie',
    category: 'Makanan',
    keywords: ['mie', 'instan', 'goreng', 'indomie'],
    visualFeatures: {
      dominantColors: ['red', 'yellow'],
      packaging: 'rectangular',
      hasText: true,
      brandLogo: 'indomie'
    },
    confidence: 0.95,
    variants: ['Goreng Original', 'Goreng Pedas', 'Goreng Jumbo']
  },
  { 
    name: 'Mie Sedaap Goreng', 
    brand: 'Sedaap',
    category: 'Makanan',
    keywords: ['mie', 'instan', 'goreng', 'sedaap'],
    visualFeatures: {
      dominantColors: ['blue', 'white'],
      packaging: 'rectangular',
      hasText: true,
      brandLogo: 'sedaap'
    },
    confidence: 0.93,
    variants: ['Goreng', 'Goreng Korean Spicy', 'Goreng Ayam Bawang']
  },
  { 
    name: 'Mie Gelas', 
    brand: 'Gelas',
    category: 'Makanan',
    keywords: ['mie', 'instan', 'gelas', 'cup'],
    visualFeatures: {
      dominantColors: ['red', 'white'],
      packaging: 'cylindrical',
      hasText: true,
      brandLogo: 'gelas'
    },
    confidence: 0.91
  },
  
  // Susu - berbagai brand
  { 
    name: 'Susu Ultra Milk', 
    brand: 'Ultra',
    category: 'Minuman',
    keywords: ['susu', 'ultra', 'milk', 'uht'],
    visualFeatures: {
      dominantColors: ['white', 'blue'],
      packaging: 'rectangular',
      hasText: true,
      brandLogo: 'ultra'
    },
    confidence: 0.94,
    variants: ['Full Cream', 'Low Fat', 'Chocolate', 'Strawberry']
  },
  { 
    name: 'Susu Dancow', 
    brand: 'Dancow',
    category: 'Minuman',
    keywords: ['susu', 'dancow', 'milk', 'bubuk'],
    visualFeatures: {
      dominantColors: ['red', 'white'],
      packaging: 'cylindrical',
      hasText: true,
      brandLogo: 'dancow'
    },
    confidence: 0.92
  },
  { 
    name: 'Susu Frisian Flag', 
    brand: 'Frisian Flag',
    category: 'Minuman',
    keywords: ['susu', 'frisian', 'flag', 'bendera'],
    visualFeatures: {
      dominantColors: ['red', 'blue', 'white'],
      packaging: 'rectangular',
      hasText: true,
      brandLogo: 'frisian'
    },
    confidence: 0.93
  },
  
  // Kopi - berbagai brand
  { 
    name: 'Kopi Kapal Api', 
    brand: 'Kapal Api',
    category: 'Minuman',
    keywords: ['kopi', 'kapal', 'api', 'sachet'],
    visualFeatures: {
      dominantColors: ['red', 'yellow'],
      packaging: 'rectangular',
      hasText: true,
      brandLogo: 'kapal-api'
    },
    confidence: 0.90
  },
  { 
    name: 'Kopi ABC', 
    brand: 'ABC',
    category: 'Minuman',
    keywords: ['kopi', 'abc', 'susu'],
    visualFeatures: {
      dominantColors: ['brown', 'white'],
      packaging: 'rectangular',
      hasText: true,
      brandLogo: 'abc'
    },
    confidence: 0.89
  },
  { 
    name: 'Kopi Good Day', 
    brand: 'Good Day',
    category: 'Minuman',
    keywords: ['kopi', 'good', 'day', 'cappuccino'],
    visualFeatures: {
      dominantColors: ['blue', 'white'],
      packaging: 'rectangular',
      hasText: true,
      brandLogo: 'goodday'
    },
    confidence: 0.91
  },
  
  // Sabun - berbagai brand
  { 
    name: 'Sabun Lifebuoy', 
    brand: 'Lifebuoy',
    category: 'Kebersihan',
    keywords: ['sabun', 'lifebuoy', 'mandi'],
    visualFeatures: {
      dominantColors: ['red', 'white'],
      packaging: 'rectangular',
      hasText: true,
      brandLogo: 'lifebuoy'
    },
    confidence: 0.92
  },
  { 
    name: 'Sabun Lux', 
    brand: 'Lux',
    category: 'Kebersihan',
    keywords: ['sabun', 'lux', 'mandi', 'batangan'],
    visualFeatures: {
      dominantColors: ['pink', 'white'],
      packaging: 'rectangular',
      hasText: true,
      brandLogo: 'lux'
    },
    confidence: 0.91
  },
  { 
    name: 'Sabun Dettol', 
    brand: 'Dettol',
    category: 'Kebersihan',
    keywords: ['sabun', 'dettol', 'antiseptik'],
    visualFeatures: {
      dominantColors: ['green', 'white'],
      packaging: 'rectangular',
      hasText: true,
      brandLogo: 'dettol'
    },
    confidence: 0.93
  },
  
  // Shampoo - berbagai brand
  { 
    name: 'Shampoo Pantene', 
    brand: 'Pantene',
    category: 'Kebersihan',
    keywords: ['shampoo', 'pantene', 'rambut'],
    visualFeatures: {
      dominantColors: ['yellow', 'white'],
      packaging: 'cylindrical',
      hasText: true,
      brandLogo: 'pantene'
    },
    confidence: 0.90
  },
  { 
    name: 'Shampoo Clear', 
    brand: 'Clear',
    category: 'Kebersihan',
    keywords: ['shampoo', 'clear', 'anti', 'ketombe'],
    visualFeatures: {
      dominantColors: ['blue', 'white'],
      packaging: 'cylindrical',
      hasText: true,
      brandLogo: 'clear'
    },
    confidence: 0.89
  },
  { 
    name: 'Shampoo Sunsilk', 
    brand: 'Sunsilk',
    category: 'Kebersihan',
    keywords: ['shampoo', 'sunsilk', 'rambut'],
    visualFeatures: {
      dominantColors: ['pink', 'white'],
      packaging: 'cylindrical',
      hasText: true,
      brandLogo: 'sunsilk'
    },
    confidence: 0.88
  },
  
  // Pasta Gigi
  { 
    name: 'Pasta Gigi Pepsodent', 
    brand: 'Pepsodent',
    category: 'Kebersihan',
    keywords: ['pasta', 'gigi', 'pepsodent', 'odol'],
    visualFeatures: {
      dominantColors: ['blue', 'white'],
      packaging: 'cylindrical',
      hasText: true,
      brandLogo: 'pepsodent'
    },
    confidence: 0.94
  },
  { 
    name: 'Pasta Gigi Close Up', 
    brand: 'Close Up',
    category: 'Kebersihan',
    keywords: ['pasta', 'gigi', 'closeup', 'close'],
    visualFeatures: {
      dominantColors: ['red', 'white'],
      packaging: 'cylindrical',
      hasText: true,
      brandLogo: 'closeup'
    },
    confidence: 0.92
  },
  
  // Detergen
  { 
    name: 'Detergen Rinso', 
    brand: 'Rinso',
    category: 'Kebersihan',
    keywords: ['detergen', 'rinso', 'cuci', 'baju'],
    visualFeatures: {
      dominantColors: ['blue', 'white'],
      packaging: 'rectangular',
      hasText: true,
      brandLogo: 'rinso'
    },
    confidence: 0.91
  },
  { 
    name: 'Detergen Surf', 
    brand: 'Surf',
    category: 'Kebersihan',
    keywords: ['detergen', 'surf', 'cuci'],
    visualFeatures: {
      dominantColors: ['green', 'white'],
      packaging: 'rectangular',
      hasText: true,
      brandLogo: 'surf'
    },
    confidence: 0.90
  },
  
  // Snack
  { 
    name: 'Chitato', 
    brand: 'Chitato',
    category: 'Snack',
    keywords: ['chitato', 'keripik', 'kentang', 'snack'],
    visualFeatures: {
      dominantColors: ['red', 'yellow'],
      packaging: 'rectangular',
      hasText: true,
      brandLogo: 'chitato'
    },
    confidence: 0.89
  },
  { 
    name: 'Taro', 
    brand: 'Taro',
    category: 'Snack',
    keywords: ['taro', 'snack', 'keripik'],
    visualFeatures: {
      dominantColors: ['green', 'white'],
      packaging: 'rectangular',
      hasText: true,
      brandLogo: 'taro'
    },
    confidence: 0.87
  },
  
  // Produk TANPA KEMASAN (Makanan UMKM)
  { 
    name: 'Bakso', 
    brand: null,
    category: 'Makanan',
    keywords: ['bakso', 'meatball', 'daging', 'bulat'],
    visualFeatures: {
      dominantColors: ['white', 'brown'],
      packaging: 'none',
      hasText: false,
      isFood: true
    },
    confidence: 0.70,
    needsManualInput: true
  },
  { 
    name: 'Gorengan', 
    brand: null,
    category: 'Makanan',
    keywords: ['gorengan', 'pisang', 'tempe', 'tahu', 'goreng'],
    visualFeatures: {
      dominantColors: ['brown', 'yellow'],
      packaging: 'none',
      hasText: false,
      isFood: true
    },
    confidence: 0.65,
    needsManualInput: true
  },
  { 
    name: 'Nasi Goreng', 
    brand: null,
    category: 'Makanan',
    keywords: ['nasi', 'goreng', 'rice', 'fried'],
    visualFeatures: {
      dominantColors: ['brown', 'white'],
      packaging: 'none',
      hasText: false,
      isFood: true
    },
    confidence: 0.68,
    needsManualInput: true
  },
  { 
    name: 'Kue', 
    brand: null,
    category: 'Makanan',
    keywords: ['kue', 'cake', 'pastry', 'manis'],
    visualFeatures: {
      dominantColors: ['brown', 'white', 'yellow'],
      packaging: 'none',
      hasText: false,
      isFood: true
    },
    confidence: 0.65,
    needsManualInput: true
  },
  { 
    name: 'Sayur', 
    brand: null,
    category: 'Makanan',
    keywords: ['sayur', 'vegetable', 'hijau', 'segar'],
    visualFeatures: {
      dominantColors: ['green', 'red'],
      packaging: 'none',
      hasText: false,
      isFood: true
    },
    confidence: 0.60,
    needsManualInput: true
  },
  { 
    name: 'Lauk Pauk', 
    brand: null,
    category: 'Makanan',
    keywords: ['lauk', 'ayam', 'ikan', 'daging'],
    visualFeatures: {
      dominantColors: ['brown', 'red'],
      packaging: 'none',
      hasText: false,
      isFood: true
    },
    confidence: 0.65,
    needsManualInput: true
  },
  { 
    name: 'Minuman Segar', 
    brand: null,
    category: 'Minuman',
    keywords: ['minuman', 'juice', 'segar', 'es'],
    visualFeatures: {
      dominantColors: ['red', 'yellow', 'green'],
      packaging: 'none',
      hasText: false,
      isFood: true
    },
    confidence: 0.60,
    needsManualInput: true
  }
];

/**
 * Match image features dengan database produk
 */
function matchProductByFeatures(imageFeatures) {
  const matches = [];
  
  productDatabase.forEach(product => {
    let score = 0;
    let matchDetails = [];
    
    // Check color matching
    const colorMatches = Object.keys(imageFeatures.colorPatterns)
      .filter(color => imageFeatures.colorPatterns[color])
      .filter(color => product.visualFeatures.dominantColors.includes(color));
    
    if (colorMatches.length > 0) {
      score += colorMatches.length * 0.3;
      matchDetails.push(`Warna: ${colorMatches.join(', ')}`);
    }
    
    // Check shape matching
    const shapeMatch = 
      (imageFeatures.shapeFeatures.rectangular && product.visualFeatures.packaging === 'rectangular') ||
      (imageFeatures.shapeFeatures.cylindrical && product.visualFeatures.packaging === 'cylindrical');
    
    if (shapeMatch) {
      score += 0.4;
      matchDetails.push(`Bentuk: ${product.visualFeatures.packaging}`);
    }
    
    // Add base confidence
    score += product.confidence * 0.3;
    
    if (score > 0.3) {
      matches.push({
        product,
        score,
        matchDetails,
        confidence: Math.min(score, 0.98)
      });
    }
  });
  
  // Sort by score
  matches.sort((a, b) => b.score - a.score);
  
  return matches;
}

/**
 * Analyze product image dan extract info (Enhanced AI)
 * Menggunakan image feature extraction dan pattern matching
 */
export async function analyzeProductImage(imageData) {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  try {
    // Step 1: Validasi apakah gambar adalah produk
    const productCheck = isProductImage(imageData);
    
    if (!productCheck.isProduct) {
      return {
        success: false,
        error: 'Bukan Produk',
        message: productCheck.reason,
        suggestion: 'Silakan foto produk kemasan (bukan wajah atau objek lain)',
        product: null
      };
    }
    
    // Step 2: Extract features dari image
    const imageFeatures = extractImageFeatures(imageData);
    
    // Step 3: Match dengan database produk
    const matches = matchProductByFeatures(imageFeatures);
    
    if (matches.length === 0) {
      // Fallback ke random jika tidak ada match
      const randomProduct = productDatabase[Math.floor(Math.random() * productDatabase.length)];
      return {
        success: true,
        product: {
          name: randomProduct.name,
          brand: randomProduct.brand,
          category: randomProduct.category,
          confidence: 0.65,
          suggestedPrice: Math.floor(Math.random() * 20000) + 5000,
          matchDetails: ['Deteksi umum - confidence rendah'],
          alternatives: []
        }
      };
    }
    
    // Ambil match terbaik
    const bestMatch = matches[0];
    
    // Ambil alternatif (top 3)
    const alternatives = matches.slice(1, 4).map(m => ({
      name: m.product.name,
      brand: m.product.brand,
      confidence: m.confidence,
      category: m.product.category
    }));
    
    // Generate suggested price based on category
    const priceRange = {
      'Makanan': { min: 2000, max: 5000 },
      'Minuman': { min: 3000, max: 15000 },
      'Kebersihan': { min: 5000, max: 30000 },
      'Snack': { min: 2000, max: 10000 }
    };
    
    const range = priceRange[bestMatch.product.category] || { min: 5000, max: 20000 };
    const suggestedPrice = Math.floor(Math.random() * (range.max - range.min) + range.min);
    
    // Check if product needs manual input (unpackaged products)
    const needsManualInput = bestMatch.product.needsManualInput || 
                            productCheck.needsManualInput || 
                            bestMatch.confidence < 0.70;
    
    return {
      success: true,
      product: {
        name: bestMatch.product.name,
        brand: bestMatch.product.brand,
        category: bestMatch.product.category,
        confidence: bestMatch.confidence,
        suggestedPrice: Math.round(suggestedPrice / 500) * 500,
        matchDetails: bestMatch.matchDetails,
        alternatives: alternatives,
        variants: bestMatch.product.variants || [],
        needsManualInput: needsManualInput,
        productType: productCheck.type,
        message: needsManualInput ? 
          '⚠️ Produk terdeteksi tapi perlu konfirmasi. Silakan cek dan edit nama produk sesuai kebutuhan.' : 
          '✅ Produk terdeteksi dengan baik'
      }
    };
    
  } catch (error) {
    console.error('Error analyzing image:', error);
    return {
      success: false,
      error: 'Gagal menganalisis gambar',
      product: null
    };
  }
}

/**
 * AI Recommendations untuk stok produk
 * Berdasarkan pola penjualan dan musim
 */
export function getStockRecommendations(products, sales) {
  const recommendations = [];
  
  // Analisis setiap produk
  products.forEach(product => {
    // Hitung rata-rata penjualan per hari
    const productSales = sales.filter(s => s.productId === product.id);
    const avgDailySales = productSales.length > 0 
      ? productSales.reduce((sum, s) => sum + s.quantity, 0) / 7 
      : 0;
    
    // Prediksi stok habis dalam berapa hari
    const daysUntilEmpty = avgDailySales > 0 
      ? Math.floor(product.stock / avgDailySales) 
      : 999;
    
    // Rekomendasi berdasarkan prediksi
    if (daysUntilEmpty < 3 && product.stock > 0) {
      recommendations.push({
        type: 'urgent',
        priority: 'high',
        product: product.name,
        message: `Stok ${product.name} akan habis dalam ${daysUntilEmpty} hari!`,
        action: 'Segera restok',
        suggestedQuantity: Math.ceil(avgDailySales * 14), // 2 minggu supply
        reason: 'Berdasarkan pola penjualan, produk ini laku cepat'
      });
    } else if (product.stock < 10) {
      recommendations.push({
        type: 'warning',
        priority: 'medium',
        product: product.name,
        message: `Stok ${product.name} menipis (${product.stock} unit)`,
        action: 'Pertimbangkan restok',
        suggestedQuantity: Math.ceil(avgDailySales * 7), // 1 minggu supply
        reason: 'Stok di bawah batas minimum'
      });
    }
  });
  
  // Sort by priority
  return recommendations.sort((a, b) => {
    const priorityOrder = { high: 3, medium: 2, low: 1 };
    return priorityOrder[b.priority] - priorityOrder[a.priority];
  });
}

/**
 * AI Recommendations untuk meningkatkan penjualan
 * Berdasarkan analisis produk populer dan tren
 */
export function getSalesRecommendations(products, sales) {
  const recommendations = [];
  
  // Analisis produk terlaris
  const productSalesCount = {};
  sales.forEach(sale => {
    productSalesCount[sale.productId] = (productSalesCount[sale.productId] || 0) + sale.quantity;
  });
  
  // Sort produk by sales
  const sortedProducts = products
    .map(p => ({
      ...p,
      totalSales: productSalesCount[p.id] || 0
    }))
    .sort((a, b) => b.totalSales - a.totalSales);
  
  // Rekomendasi produk terlaris
  if (sortedProducts.length > 0 && sortedProducts[0].totalSales > 0) {
    const topProduct = sortedProducts[0];
    recommendations.push({
      type: 'bestseller',
      priority: 'high',
      title: '🔥 Produk Terlaris',
      product: topProduct.name,
      message: `${topProduct.name} adalah produk terlaris Anda dengan ${topProduct.totalSales} unit terjual`,
      action: 'Pastikan stok selalu tersedia',
      insight: 'Produk ini menghasilkan revenue tertinggi'
    });
  }
  
  // Rekomendasi produk yang jarang terjual
  const slowMoving = sortedProducts.filter(p => p.totalSales === 0 && p.stock > 5);
  if (slowMoving.length > 0) {
    recommendations.push({
      type: 'slow_moving',
      priority: 'medium',
      title: '📊 Produk Slow Moving',
      products: slowMoving.map(p => p.name).slice(0, 3),
      message: `${slowMoving.length} produk belum terjual`,
      action: 'Pertimbangkan promo atau diskon',
      insight: 'Produk ini mengikat modal tanpa menghasilkan revenue'
    });
  }
  
  // Rekomendasi waktu terbaik untuk jualan
  const salesByHour = {};
  sales.forEach(sale => {
    const hour = new Date(sale.date).getHours();
    salesByHour[hour] = (salesByHour[hour] || 0) + 1;
  });
  
  const peakHour = Object.keys(salesByHour).reduce((a, b) => 
    salesByHour[a] > salesByHour[b] ? a : b, 0
  );
  
  if (sales.length > 5) {
    recommendations.push({
      type: 'timing',
      priority: 'low',
      title: '⏰ Waktu Penjualan Optimal',
      message: `Penjualan tertinggi terjadi sekitar pukul ${peakHour}:00`,
      action: 'Pastikan stok lengkap di jam-jam sibuk',
      insight: 'Optimalkan operasional di jam peak'
    });
  }
  
  // Rekomendasi bundling
  if (sortedProducts.length >= 2) {
    const top2 = sortedProducts.slice(0, 2);
    recommendations.push({
      type: 'bundling',
      priority: 'medium',
      title: '🎁 Saran Paket Bundling',
      products: top2.map(p => p.name),
      message: `Buat paket bundling ${top2[0].name} + ${top2[1].name}`,
      action: 'Tawarkan harga spesial untuk paket',
      insight: 'Bundling dapat meningkatkan average transaction value'
    });
  }
  
  return recommendations;
}

/**
 * AI Price Suggestion berdasarkan kategori dan market
 */
export function suggestPrice(productName, category) {
  // Price ranges by category (in IDR)
  const priceRanges = {
    'Makanan': { min: 2000, max: 25000, markup: 1.3 },
    'Minuman': { min: 3000, max: 15000, markup: 1.25 },
    'Kebersihan': { min: 5000, max: 50000, markup: 1.35 },
    'Lainnya': { min: 5000, max: 100000, markup: 1.4 }
  };
  
  const range = priceRanges[category] || priceRanges['Lainnya'];
  const basePrice = Math.floor(Math.random() * (range.max - range.min) + range.min);
  const suggestedPrice = Math.round(basePrice / 500) * 500; // Round to nearest 500
  
  return {
    suggestedPrice,
    minPrice: Math.round(suggestedPrice * 0.8),
    maxPrice: Math.round(suggestedPrice * 1.2),
    markup: range.markup,
    confidence: 0.85
  };
}

/**
 * Predict demand untuk produk
 */
export function predictDemand(product, sales, daysAhead = 7) {
  // Get historical sales for this product
  const productSales = sales.filter(s => s.productId === product.id);
  
  if (productSales.length === 0) {
    return {
      predictedDemand: 0,
      confidence: 0.3,
      message: 'Belum ada data penjualan untuk prediksi'
    };
  }
  
  // Calculate average daily sales
  const totalQuantity = productSales.reduce((sum, s) => sum + s.quantity, 0);
  const avgDailySales = totalQuantity / 7; // Assume 7 days of data
  
  // Simple linear prediction
  const predictedDemand = Math.ceil(avgDailySales * daysAhead);
  
  // Calculate confidence based on data consistency
  const variance = productSales.reduce((sum, s) => {
    return sum + Math.pow(s.quantity - avgDailySales, 2);
  }, 0) / productSales.length;
  
  const confidence = Math.max(0.5, Math.min(0.95, 1 - (variance / 100)));
  
  return {
    predictedDemand,
    avgDailySales: Math.round(avgDailySales * 10) / 10,
    confidence,
    message: `Diprediksi akan terjual ${predictedDemand} unit dalam ${daysAhead} hari ke depan`,
    recommendation: predictedDemand > product.stock 
      ? `Tambah stok minimal ${predictedDemand - product.stock} unit`
      : 'Stok mencukupi untuk periode ini'
  };
}

/**
 * Generate business insights
 */
export function generateBusinessInsights(products, sales) {
  const totalRevenue = sales.reduce((sum, s) => sum + s.total, 0);
  const totalProducts = products.length;
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
  const avgProductPrice = products.reduce((sum, p) => sum + p.price, 0) / totalProducts;
  
  return {
    revenue: {
      total: totalRevenue,
      average: sales.length > 0 ? totalRevenue / sales.length : 0,
      trend: totalRevenue > 100000 ? 'positive' : 'neutral'
    },
    inventory: {
      totalProducts,
      totalStock,
      avgPrice: avgProductPrice,
      stockValue: products.reduce((sum, p) => sum + (p.price * p.stock), 0)
    },
    performance: {
      salesCount: sales.length,
      conversionRate: 0.75, // Mock data
      customerSatisfaction: 4.5 // Mock data
    },
    suggestions: [
      'Fokus pada produk dengan margin tinggi',
      'Optimalkan stok produk terlaris',
      'Pertimbangkan diversifikasi produk'
    ]
  };
}
