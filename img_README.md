# Gambar untuk Halaman Home (index.blade.php)

## Gambar yang Digunakan di Halaman Home

### 1. Hero Background
- **File**: `rotan.jpg`
- **Lokasi CSS**: `public/assets/css/scss/sections/_hero.scss`
- **Penggunaan**: Background untuk hero section (bagian utama halaman)
- **Path di Blade**: Digunakan melalui CSS class `.hero-bg`

### 2. Logo
- **File**: `logo.png`
- **Penggunaan**: Logo di header/navbar
- **Path di Blade**: `/assets/img/logo.png`

### 3. Product Images (Bagian "Our Products")
- **File**: 
  - `products/product-img-1.jpg` - Strawberry
  - `products/product-img-2.jpg` - Berry
  - `products/product-img-3.jpg` - Lemon
- **Penggunaan**: Gambar produk di section "Our Products"
- **Path di Blade**: `/assets/img/products/product-img-1.jpg`

### 4. Banner Image (Deal of the Month)
- **File**: `a.jpg`
- **Penggunaan**: Gambar untuk section "Deal of the month"
- **Path di Blade**: `/assets/img/a.jpg`

### 5. Testimonial Avatars
- **File**:
  - `avaters/avatar1.png` - Saira Hakim
  - `avaters/avatar2.png` - David Niph
  - `avaters/avatar3.png` - Jacob Sikim
- **Penggunaan**: Foto testimonial customers
- **Path di Blade**: `/assets/img/avaters/avatar1.png`

### 6. News Background Images
- **File**: 
  - `latest-news/news-bg-1.jpg`
  - `latest-news/news-bg-2.jpg`
  - `latest-news/news-bg-3.jpg`
- **Penggunaan**: Background untuk news cards
- **Path di Blade**: Digunakan melalui CSS

### 7. Company Logos
- **File**: 
  - `company-logos/1.png`
  - `company-logos/2.png`
  - `company-logos/3.png`
  - `company-logos/4.png`
  - `company-logos/5.png`
- **Penggunaan**: Logo partner/company di footer section
- **Path di Blade**: `/assets/img/company-logos/1.png`

### 8. Favicon
- **File**: `favicon.png`
- **Penggunaan**: Icon di browser tab
- **Path di Blade**: `/assets/img/favicon.png`

## Struktur Folder

```
public/assets/img/
├── rotan.jpg (Hero background - Rotan)
├── hero-bg-2.jpg (Slider background 2)
├── hero-bg-3.jpg (Slider background 3)
├── logo.png (Logo)
├── favicon.png (Favicon)
├── a.jpg (Banner image)
├── products/
│   ├── product-img-1.jpg
│   ├── product-img-2.jpg
│   ├── product-img-3.jpg
│   ├── product-img-4.jpg
│   ├── product-img-5.jpg
│   └── product-img-6.jpg
├── avaters/
│   ├── avatar1.png
│   ├── avatar2.png
│   └── avatar3.png
├── latest-news/
│   ├── news-bg-1.jpg
│   ├── news-bg-2.jpg
│   ├── news-bg-3.jpg
│   ├── news-bg-4.jpg
│   ├── news-bg-5.jpg
│   └── news-bg-6.jpg
└── company-logos/
    ├── 1.png
    ├── 2.png
    ├── 3.png
    ├── 4.png
    └── 5.png
```

## Catatan
- Semua path menggunakan `/assets/` (absolute path dari root)
- Gambar sudah terorganisir dengan baik sesuai fungsinya
- Untuk mengganti gambar, cukup replace file dengan nama yang sama

