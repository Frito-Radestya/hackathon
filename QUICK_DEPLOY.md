# 🚀 Quick Deploy - 5 Menit

## Cara Tercepat Deploy DagangCerdas

### Step 1: Push ke GitHub (2 menit)

```bash
# Buka terminal di folder project
cd d:\UMKM\dagangcerdas

# Initialize git (jika belum)
git init

# Add semua file
git add .

# Commit
git commit -m "Ready to deploy"

# Buat repository di GitHub dulu: https://github.com/new
# Nama: dagangcerdas

# Connect ke GitHub (ganti USERNAME dengan username GitHub Anda)
git remote add origin https://github.com/USERNAME/dagangcerdas.git

# Push
git push -u origin main
```

### Step 2: Deploy ke Vercel (3 menit)

1. **Buka Vercel**
   - https://vercel.com/signup
   - Klik "Continue with GitHub"

2. **Import Project**
   - Klik "Add New..." → "Project"
   - Pilih "dagangcerdas"
   - Klik "Import"

3. **Deploy**
   - Framework: Vite (auto-detect)
   - Klik "Deploy"
   - Tunggu 1-2 menit

4. **Done!**
   ```
   ✅ Website online di:
   https://dagangcerdas.vercel.app
   ```

### Step 3: Share Link

Copy link dan share via:
- WhatsApp
- Email
- Social Media

---

## 🎯 Link Anda

Setelah deploy, link akan seperti ini:
```
https://dagangcerdas-[username].vercel.app
```

Atau custom:
```
https://dagangcerdas.vercel.app
```

---

## 🔄 Update Website

Setiap kali ada perubahan:

```bash
# Edit code
# Save

# Commit & push
git add .
git commit -m "Update fitur"
git push

# ✅ Vercel otomatis deploy!
```

---

## ❓ Troubleshooting

### Error saat push ke GitHub?
```bash
# Cek remote
git remote -v

# Jika salah, hapus dan tambah lagi
git remote remove origin
git remote add origin https://github.com/USERNAME/dagangcerdas.git
git push -u origin main
```

### Build failed di Vercel?
```bash
# Test build locally
npm run build

# Jika error, fix dulu
# Lalu push lagi
```

---

## ✅ Checklist

- [ ] Repository dibuat di GitHub
- [ ] Code di-push ke GitHub
- [ ] Account Vercel dibuat
- [ ] Project di-import ke Vercel
- [ ] Deploy berhasil
- [ ] Website bisa diakses
- [ ] Link dishare

---

**Website siap online dalam 5 menit!** 🚀
