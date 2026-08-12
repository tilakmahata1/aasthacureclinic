# 🌸 Aastha Nature Cure Clinic — Website

A full-stack marketing & booking website for **Aastha Nature Cure Clinic Pvt. Ltd.**,
themed after [naturecure-clinic.ca](https://naturecure-clinic.ca/) with the clinic's
own lotus branding — built with Next.js (JavaScript) on the frontend and Django REST
Framework on the backend, with contact & appointment forms delivered straight to
**aasthanaturecure6@gmail.com** via Gmail SMTP.

---

## 🎨 Design System

| Element | Choice |
|---|---|
| Primary color | Forest Green `#1f4d3a` (from the clinic logo) |
| Accent color | Lotus Gold `#c9a876` |
| Background | Warm Cream `#faf6ee` |
| Display font | Fraunces (serif, organic) |
| Body font | Work Sans |
| Devanagari | Noto Sans Devanagari (for "स्वस्थं जीवनम्") |
| Signature motif | Hand-drawn line-art lotus (`LotusMark`), petal-shaped image frames, floating leaf animations |
| Animation | Framer Motion scroll-reveals, blooming lotus, floating leaves, rotating badge |

---

## 🗂️ Project Structure

```
aastha/
├── frontend/                    Next.js 14 (App Router, JavaScript)
│   ├── app/
│   │   ├── page.js              Home
│   │   ├── about/page.js
│   │   ├── services/page.js     Full price list (from rate card)
│   │   ├── contact/page.js      Contact form + map
│   │   └── book-appointment/page.js
│   ├── components/
│   │   ├── Navbar.js, Footer.js, Hero.js
│   │   ├── ServicesPreview.js, WhyChooseUs.js, AboutPreview.js
│   │   ├── InsightsSection.js, CTABanner.js
│   │   ├── ContactForm.js, AppointmentForm.js
│   │   ├── LotusMark.js         Signature animated SVG
│   │   └── AnimatedSection.js   Scroll-reveal wrapper
│   └── lib/
│       ├── api.js               Axios client
│       ├── servicesData.js      All services & pricing (from rate card photo)
│       └── utils.js
│
└── backend/                     Django REST Framework
    ├── core/
    │   ├── models.py            ContactMessage, Appointment
    │   ├── serializers.py       Server-side validation
    │   ├── views.py             Sends emails via Gmail SMTP
    │   └── admin.py             View submissions in Django admin
    ├── templates/emails/        Branded HTML email templates
    └── naturecure/settings.py
```

---

## 🚀 Quick Start

### 1. Frontend

```bash
cd frontend
npm install
cp .env.example .env.local     # already pre-filled for local dev
npm run dev
```
Visit **http://localhost:3000**

### 2. Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt

# .env is already included with console email backend for instant testing
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```
API runs at **http://localhost:8000/api** · Admin at **http://localhost:8000/django-admin**

With the default `.env`, submitted form emails print to your terminal instead of
sending — perfect for testing without Gmail credentials.

### 3. Docker (both services together)

```bash
docker-compose up --build
```

---

## 📧 Enabling Real Gmail SMTP Delivery

The contact form and appointment form both send email through
**aasthanaturecure6@gmail.com**. Gmail blocks the normal account password for
SMTP, so you need an **App Password**:

1. Enable **2-Step Verification** on the Gmail account
2. Go to **https://myaccount.google.com/apppasswords**
3. Create an app password for "Mail" → copy the 16-character code
4. In `backend/.env`:
   ```
   EMAIL_HOST_PASSWORD=your_16_char_app_password
   ```
5. **Remove or comment out** this line so Django uses real SMTP instead of the console:
   ```
   # EMAIL_BACKEND=django.core.mail.backends.console.EmailBackend
   ```
6. Test it:
   ```bash
   python manage.py test_email youraddress@example.com
   ```

Every contact/appointment submission then sends **two emails**:
- A notification to `aasthanaturecure6@gmail.com` (the clinic inbox)
- A branded auto-reply confirmation to the person who submitted the form

---

## 📄 Pages

| Page | Route | Highlights |
|---|---|---|
| Home | `/` | Animated hero, service preview grid, why-choose-us, wellness tips, CTA |
| About | `/about` | Mission, values, team, quote section |
| Services & Pricing | `/services` | **Every price from the clinic rate card** — physiotherapy, natural therapies, acupuncture & cupping, yoga, treatment packages, in-patient room charges |
| Contact | `/contact` | Validated contact form → email to clinic + auto-reply, embedded map |
| Book Appointment | `/book-appointment` | Validated booking form with service/date/time picker |

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/contact/` | Submit contact form — validates, stores, emails clinic + auto-replies sender |
| POST | `/api/appointments/` | Submit appointment request — validates, stores, emails clinic + confirms to patient |

Both endpoints return field-level validation errors as JSON (e.g. `{"email": ["Enter a valid email address."]}`),
which the frontend forms display inline.

---

## 🖼️ Placeholder Images

All images currently use [picsum.photos](https://picsum.photos) seeded placeholders
(`hero`, `about`, `team`, etc.) so the site renders correctly out of the box.
Swap them for real clinic photography by replacing the `src` values in:

- `components/Hero.js`
- `components/WhyChooseUs.js`
- `components/AboutPreview.js`
- `app/about/page.js`
- `app/book-appointment/page.js`

The lotus logo in the Navbar/Footer is hand-coded as inline SVG matching your
provided logo — swap it for your exact logo file whenever ready.

---

## 📱 Responsiveness

Every page is built mobile-first with Tailwind breakpoints (`sm`, `lg`) — tested
patterns include a collapsing navbar with animated mobile menu, stacked hero on
small screens, responsive pricing lists, and touch-friendly form fields.

---

## License

Built for Aastha Nature Cure Clinic Pvt. Ltd. — all rights reserved.
