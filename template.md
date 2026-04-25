<!DOCTYPE html>

<html lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Civic Curator - Dashboard</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Public+Sans:wght@400;500;600;700;800;900&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              "colors": {
                      "surface": "#f8f9fa",
                      "on-secondary": "#ffffff",
                      "surface-container-low": "#f3f4f5",
                      "tertiary-fixed-dim": "#ffb595",
                      "surface-container-high": "#e7e8e9",
                      "secondary-fixed": "#cfe6f2",
                      "primary": "#00408b",
                      "on-error-container": "#93000a",
                      "on-secondary-container": "#526772",
                      "surface-tint": "#0e5bbb",
                      "on-primary-fixed": "#001a40",
                      "on-secondary-fixed": "#071e27",
                      "outline": "#727784",
                      "primary-fixed": "#d7e2ff",
                      "on-tertiary-container": "#ffc5ac",
                      "error": "#ba1a1a",
                      "on-surface-variant": "#424752",
                      "on-tertiary": "#ffffff",
                      "on-error": "#ffffff",
                      "background": "#f8f9fa",
                      "secondary-container": "#cfe6f2",
                      "secondary": "#4c616c",
                      "surface-container-lowest": "#ffffff",
                      "outline-variant": "#c2c6d4",
                      "inverse-on-surface": "#f0f1f2",
                      "surface-container": "#edeeef",
                      "surface-dim": "#d9dadb",
                      "surface-variant": "#e1e3e4",
                      "surface-bright": "#f8f9fa",
                      "surface-container-highest": "#e1e3e4",
                      "on-surface": "#191c1d",
                      "on-background": "#191c1d",
                      "tertiary": "#752b00",
                      "inverse-primary": "#acc7ff",
                      "inverse-surface": "#2e3132",
                      "on-secondary-fixed-variant": "#354a53",
                      "on-primary-fixed-variant": "#004492",
                      "tertiary-container": "#9b3c01",
                      "secondary-fixed-dim": "#b4cad6",
                      "primary-fixed-dim": "#acc7ff",
                      "on-primary-container": "#bed2ff",
                      "on-primary": "#ffffff",
                      "on-tertiary-fixed": "#360f00",
                      "on-tertiary-fixed-variant": "#7c2e00",
                      "primary-container": "#0057b7",
                      "tertiary-fixed": "#ffdbcd",
                      "error-container": "#ffdad6"
              },
              "borderRadius": {
                      "DEFAULT": "0.125rem",
                      "lg": "0.25rem",
                      "xl": "0.5rem",
                      "full": "0.75rem"
              },
              "spacing": {},
              "fontFamily": {
                      "headline": [
                              "Public Sans"
                      ],
                      "body": [
                              "Public Sans"
                      ],
                      "label": [
                              "Public Sans"
                      ]
              }
      },
          },
        }
      </script>
<style>
        body {
            font-family: 'Public Sans', sans-serif;
        }
      </style>
</head>
<body class="bg-surface text-on-surface flex min-h-screen">
<!-- SideNavBar (Hidden on Mobile, Visible on md+) -->
<nav class="hidden md:flex h-screen w-72 fixed left-0 top-0 z-50 bg-slate-50 dark:bg-slate-900 border-none flat no-shadow flex-col gap-y-2 py-6 h-full shadow-2xl shadow-blue-900/10">
<!-- Header -->
<div class="px-6 mb-8 flex items-center gap-4">
<img alt="Neighborhood insignia" class="w-12 h-12 rounded-full object-cover shadow-sm" data-alt="a polished minimal geometric logo depicting abstract houses in deep blue on white background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1q1MlJ4NbOclHAbERUYmV5xThFQ2rAdGJqSUTrgIDRerps6O_3xO31l_6YwvRAuGu8Djk1ZYDTYlORt-S7Ufk5vsKYfgWkb1xkSRAHTcJwi2nShCwDE1EmG-Nulpql9q2CQiMZOUCeAEoIeNnYspc2LgklMiDHGAiswwT2_J8pn1hpJPhKDVWwiugDPheQvR_2ZAXHJohlz_MuUoYZK6RfawZg5IVztmgUmEIfxQSp0CsR9g75YPhPu1bwvVc0tnzOnvE_f4ilu88"/>
<div>
<h1 class="text-lg font-black text-blue-800 dark:text-blue-100 font-['Public_Sans'] tracking-tight">Neighborhood Hub</h1>
<p class="text-xs text-slate-500 font-medium">RT/RW Management</p>
</div>
</div>
<!-- Main Navigation -->
<div class="flex-1 px-4 space-y-1">
<a class="flex items-center gap-3 bg-blue-600 dark:bg-blue-500 text-white rounded-full mx-2 my-1 px-4 py-3 shadow-lg shadow-blue-500/30 font-['Public_Sans'] text-sm font-medium tap-highlight-transparent transform duration-200" href="#">
<span class="material-symbols-outlined" data-icon="dashboard">dashboard</span>
                Dashboard
            </a>
<a class="flex items-center gap-3 text-slate-600 dark:text-slate-400 px-4 py-3 mx-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-700 dark:hover:text-blue-300 rounded-full transition-all font-['Public_Sans'] text-sm font-medium tap-highlight-transparent transform duration-200" href="#">
<span class="material-symbols-outlined" data-icon="group">group</span>
                Resident Directory
            </a>
<a class="flex items-center gap-3 text-slate-600 dark:text-slate-400 px-4 py-3 mx-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-700 dark:hover:text-blue-300 rounded-full transition-all font-['Public_Sans'] text-sm font-medium tap-highlight-transparent transform duration-200" href="#">
<span class="material-symbols-outlined" data-icon="description">description</span>
                Document Requests
            </a>
<a class="flex items-center gap-3 text-slate-600 dark:text-slate-400 px-4 py-3 mx-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-700 dark:hover:text-blue-300 rounded-full transition-all font-['Public_Sans'] text-sm font-medium tap-highlight-transparent transform duration-200" href="#">
<span class="material-symbols-outlined" data-icon="analytics">analytics</span>
                Financial Reports
            </a>
</div>
<!-- CTA & Footer -->
<div class="px-6 mt-auto space-y-4">
<button class="w-full bg-gradient-to-r from-primary to-primary-container text-on-primary rounded-full py-3 px-4 shadow-md font-semibold text-sm flex justify-center items-center gap-2 hover:opacity-90 transition-opacity">
<span class="material-symbols-outlined" data-icon="campaign">campaign</span>
                Broadcast Alert
            </button>
<div class="pt-4 space-y-1">
<a class="flex items-center gap-3 text-slate-600 dark:text-slate-400 px-4 py-3 mx-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-700 dark:hover:text-blue-300 rounded-full transition-all font-['Public_Sans'] text-sm font-medium tap-highlight-transparent transform duration-200" href="#">
<span class="material-symbols-outlined" data-icon="settings">settings</span>
                    Settings
                </a>
<a class="flex items-center gap-3 text-slate-600 dark:text-slate-400 px-4 py-3 mx-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-700 dark:hover:text-blue-300 rounded-full transition-all font-['Public_Sans'] text-sm font-medium tap-highlight-transparent transform duration-200" href="#">
<span class="material-symbols-outlined" data-icon="contact_support">contact_support</span>
                    Support
                </a>
</div>
</div>
</nav>
<!-- Main Content Canvas -->
<main class="flex-1 md:ml-72 flex flex-col min-h-screen">
<!-- TopAppBar -->
<header class="bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl docked full-width top-0 sticky z-40 no-border shadow-sm shadow-blue-900/5 shadow-[0_12px_40px_rgba(25,28,29,0.06)] flex justify-between items-center px-8 py-4 w-full">
<div class="flex items-center gap-4">
<div class="md:hidden">
<span class="text-xl font-bold text-blue-900 dark:text-blue-200 tracking-tighter font-['Public_Sans']">Civic Curator</span>
</div>
<!-- Search Bar -->
<div class="hidden md:flex items-center bg-surface-container-low rounded-full px-4 py-2 w-64 focus-within:bg-surface-container transition-colors">
<span class="material-symbols-outlined text-on-surface-variant mr-2 text-xl" data-icon="search">search</span>
<input class="bg-transparent border-none focus:ring-0 text-sm w-full text-on-surface placeholder-on-surface-variant outline-none" placeholder="Search residents, requests..." type="text"/>
</div>
</div>
<div class="flex items-center gap-4">
<button class="text-slate-500 dark:text-slate-400 hover:bg-slate-100/50 dark:hover:bg-slate-800/50 transition-colors p-2 rounded-full scale-98 active:opacity-80 transition-all duration-300">
<span class="material-symbols-outlined" data-icon="notifications">notifications</span>
</button>
<button class="text-slate-500 dark:text-slate-400 hover:bg-slate-100/50 dark:hover:bg-slate-800/50 transition-colors p-2 rounded-full scale-98 active:opacity-80 transition-all duration-300">
<span class="material-symbols-outlined" data-icon="help_outline">help_outline</span>
</button>
<img alt="Administrator profile photo" class="w-10 h-10 rounded-full object-cover ml-2 border-2 border-white shadow-sm" data-alt="close up portrait of a professional man in a crisp blue shirt smiling slightly against a soft blurred office background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB637Kkx-FU5pjZR6l1jMRLmfaEQWFEJe2wBAFhUDgWBP3MSuVrsYT1x1tUuqUVaD9bt5qHm6jyBbQZTf2dCZPORDt1tdkD3JmjUnQactkE-gDxCaqkKlD_U5GLdZuqZDIxKEF8l75tqcPIIgsBwD2hKMrhUWw90rQu1PA5i09I-JM4LxdXCHwJZ0NrFbbVQ1DE35Rc0tvScIxJYGKVd4F8cyOQxqkWfLkfUfJi58WN0FF5MiZ3Oy4PE9C9rFSi2LdxTa3HRG19Lr0N"/>
</div>
</header>
<!-- Dashboard Content -->
<div class="p-8 lg:p-12 max-w-7xl mx-auto w-full space-y-12">
<!-- Page Header & Primary Action -->
<div class="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
<div>
<h2 class="text-4xl font-extrabold text-on-surface tracking-tight mb-2">Overview</h2>
<p class="text-on-surface-variant text-lg">Good morning, here is the current state of RT 04.</p>
</div>
<button class="bg-gradient-to-r from-primary to-primary-container text-on-primary rounded-full py-3 px-6 shadow-[0_12px_40px_rgba(25,28,29,0.06)] font-semibold flex justify-center items-center gap-2 hover:opacity-90 transition-opacity whitespace-nowrap">
<span class="material-symbols-outlined" data-icon="person_add">person_add</span>
                    Add New Resident
                </button>
</div>
<!-- Stats Bento Grid -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
<!-- Stat Card 1 -->
<div class="bg-surface-container-lowest rounded-xl p-6 shadow-[0_12px_40px_rgba(25,28,29,0.06)] flex flex-col justify-between h-40">
<div class="flex justify-between items-start">
<span class="text-on-surface-variant text-sm font-semibold uppercase tracking-wider">Total Residents</span>
<div class="bg-primary-fixed/20 p-2 rounded-full text-primary">
<span class="material-symbols-outlined text-xl" data-icon="groups">groups</span>
</div>
</div>
<div>
<div class="text-4xl font-extrabold text-on-surface mb-1">482</div>
<div class="text-xs text-primary font-medium flex items-center gap-1">
<span class="material-symbols-outlined text-[14px]" data-icon="trending_up">trending_up</span>
                            +12 this month
                        </div>
</div>
</div>
<!-- Stat Card 2 -->
<div class="bg-surface-container-lowest rounded-xl p-6 shadow-[0_12px_40px_rgba(25,28,29,0.06)] flex flex-col justify-between h-40">
<div class="flex justify-between items-start">
<span class="text-on-surface-variant text-sm font-semibold uppercase tracking-wider">Families (KK)</span>
<div class="bg-secondary-fixed/50 p-2 rounded-full text-secondary">
<span class="material-symbols-outlined text-xl" data-icon="family_home">family_home</span>
</div>
</div>
<div>
<div class="text-4xl font-extrabold text-on-surface mb-1">145</div>
<div class="text-xs text-on-surface-variant">Stable across quarter</div>
</div>
</div>
<!-- Stat Card 3 -->
<div class="bg-surface-container-lowest rounded-xl p-6 shadow-[0_12px_40px_rgba(25,28,29,0.06)] flex flex-col justify-between h-40 relative overflow-hidden">
<div class="absolute -right-4 -top-4 w-24 h-24 bg-tertiary-container/10 rounded-full blur-xl"></div>
<div class="flex justify-between items-start relative z-10">
<span class="text-on-surface-variant text-sm font-semibold uppercase tracking-wider">Active Requests</span>
<div class="bg-tertiary-fixed-dim/30 p-2 rounded-full text-tertiary-container">
<span class="material-symbols-outlined text-xl" data-icon="pending_actions">pending_actions</span>
</div>
</div>
<div class="relative z-10">
<div class="text-4xl font-extrabold text-on-surface mb-1">8</div>
<div class="text-xs text-tertiary-container font-medium flex items-center gap-1">
<span class="material-symbols-outlined text-[14px]" data-icon="warning">warning</span>
                            3 require urgent review
                        </div>
</div>
</div>
<!-- Stat Card 4 -->
<div class="bg-surface-container-lowest rounded-xl p-6 shadow-[0_12px_40px_rgba(25,28,29,0.06)] flex flex-col justify-between h-40">
<div class="flex justify-between items-start">
<span class="text-on-surface-variant text-sm font-semibold uppercase tracking-wider">Treasury Balance</span>
<div class="bg-surface-container p-2 rounded-full text-on-surface">
<span class="material-symbols-outlined text-xl" data-icon="account_balance_wallet">account_balance_wallet</span>
</div>
</div>
<div>
<div class="text-2xl font-extrabold text-on-surface mb-1">Rp 45.2M</div>
<div class="text-xs text-primary font-medium flex items-center gap-1">
<span class="material-symbols-outlined text-[14px]" data-icon="arrow_upward">arrow_upward</span>
                            Dues collection at 92%
                        </div>
</div>
</div>
</div>
<!-- Main Layout Grid -->
<div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
<!-- Left Column: Activity Feed -->
<div class="lg:col-span-2 space-y-6">
<div class="flex justify-between items-center mb-4">
<h3 class="text-2xl font-bold text-on-surface tracking-tight">Recent Activity</h3>
<button class="text-primary text-sm font-semibold hover:underline">View All</button>
</div>
<div class="bg-surface-container-low rounded-xl p-2 space-y-2">
<!-- Activity Item 1 -->
<div class="bg-surface-container-lowest p-5 rounded-lg flex gap-4 items-start shadow-sm transition-all hover:shadow-[0_12px_40px_rgba(25,28,29,0.06)] cursor-pointer">
<div class="mt-1 w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-primary-container shrink-0">
<span class="material-symbols-outlined" data-icon="draft">draft</span>
</div>
<div class="flex-1">
<div class="flex justify-between items-start mb-1">
<h4 class="font-semibold text-on-surface text-lg">New Domicile Letter Request</h4>
<span class="text-xs text-on-surface-variant bg-surface px-2 py-1 rounded-sm">2h ago</span>
</div>
<p class="text-on-surface-variant text-sm">Budi Santoso (Block A4/12) requested a domicile letter for bank administration purposes.</p>
<div class="mt-3 flex gap-2">
<span class="bg-secondary-container text-on-secondary-container text-xs px-3 py-1 rounded-sm font-medium">Pending Review</span>
</div>
</div>
</div>
<!-- Activity Item 2 -->
<div class="bg-surface-container-lowest p-5 rounded-lg flex gap-4 items-start shadow-sm transition-all hover:shadow-[0_12px_40px_rgba(25,28,29,0.06)] cursor-pointer">
<div class="mt-1 w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface-variant shrink-0">
<span class="material-symbols-outlined" data-icon="campaign">campaign</span>
</div>
<div class="flex-1">
<div class="flex justify-between items-start mb-1">
<h4 class="font-semibold text-on-surface text-lg">Announcement Sent</h4>
<span class="text-xs text-on-surface-variant bg-surface px-2 py-1 rounded-sm">Yesterday</span>
</div>
<p class="text-on-surface-variant text-sm">"Upcoming weekend gotong royong for park maintenance" was broadcasted to 140 families.</p>
</div>
</div>
<!-- Activity Item 3 -->
<div class="bg-surface-container-lowest p-5 rounded-lg flex gap-4 items-start shadow-sm transition-all hover:shadow-[0_12px_40px_rgba(25,28,29,0.06)] cursor-pointer">
<div class="mt-1 w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface-variant shrink-0 relative overflow-hidden">
<img alt="Resident photo" class="w-full h-full object-cover" data-alt="profile picture of a smiling middle aged asian woman with short black hair" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjiHlc14H3PDpSIHOP6ol3VVvYDetfODDsxvIS8eu6omh7JX8rCfvhXHPmF6YfHWFpBCAPcpLLRwR72XQnBLoxczIvzPONu21Aw9BA0KkMSrhKIB-YqUgh-B66_OhqtTRvmPLA4AYv6Le8sUJ7U4WLP8UBD9-RvgALi3ld0pnKbOSTLEuTgVoBgoLKnNzxU5gowEjBBpwPtF5rsyPi3G8DnWc7SiJLO2OX8gxaaEKaY1bqbs0fBOT-_mDsmz5xJWl9Nzim8FwNOPEB"/>
</div>
<div class="flex-1">
<div class="flex justify-between items-start mb-1">
<h4 class="font-semibold text-on-surface text-lg">Resident Profile Updated</h4>
<span class="text-xs text-on-surface-variant bg-surface px-2 py-1 rounded-sm">Oct 24</span>
</div>
<p class="text-on-surface-variant text-sm">Siti Aminah updated contact information and vehicle details.</p>
</div>
</div>
</div>
</div>
<!-- Right Column: Calendar & Quick Actions -->
<div class="space-y-8">
<!-- High Priority Banner -->
<div class="bg-tertiary-container rounded-xl p-6 relative overflow-hidden shadow-[0_12px_40px_rgba(25,28,29,0.06)]">
<div class="relative z-10">
<div class="flex items-center gap-2 mb-3 text-on-tertiary-container">
<span class="material-symbols-outlined" data-icon="error">error</span>
<span class="font-bold uppercase tracking-wider text-sm">Neighborhood Alert</span>
</div>
<h4 class="text-on-tertiary text-lg font-semibold mb-2">Water Service Interruption</h4>
<p class="text-on-tertiary-container text-sm mb-4">Scheduled maintenance on Block C main pipeline tomorrow, 09:00 - 14:00.</p>
<button class="bg-on-tertiary text-tertiary-container px-4 py-2 rounded-full text-sm font-bold hover:bg-surface transition-colors">Review Details</button>
</div>
</div>
<!-- Upcoming Events -->
<div class="bg-surface-container-lowest rounded-xl p-6 shadow-[0_12px_40px_rgba(25,28,29,0.06)]">
<div class="flex justify-between items-center mb-6">
<h3 class="text-xl font-bold text-on-surface tracking-tight">Upcoming Events</h3>
<button class="text-on-surface-variant p-1 hover:bg-surface-container rounded-full transition-colors">
<span class="material-symbols-outlined" data-icon="more_horiz">more_horiz</span>
</button>
</div>
<div class="space-y-6">
<!-- Event 1 -->
<div class="flex gap-4">
<div class="flex flex-col items-center min-w-[48px]">
<span class="text-xs font-semibold text-primary uppercase">Oct</span>
<span class="text-2xl font-black text-on-surface leading-none mt-1">28</span>
</div>
<div class="border-l-2 border-surface-variant pl-4 py-1">
<h4 class="font-semibold text-on-surface mb-1">Monthly Posyandu</h4>
<p class="text-sm text-on-surface-variant flex items-center gap-1">
<span class="material-symbols-outlined text-[16px]" data-icon="schedule">schedule</span>
                                        08:00 AM - Balai Warga
                                    </p>
</div>
</div>
<!-- Event 2 -->
<div class="flex gap-4">
<div class="flex flex-col items-center min-w-[48px]">
<span class="text-xs font-semibold text-on-surface-variant uppercase">Nov</span>
<span class="text-2xl font-black text-on-surface-variant opacity-70 leading-none mt-1">02</span>
</div>
<div class="border-l-2 border-surface-variant pl-4 py-1">
<h4 class="font-semibold text-on-surface mb-1">Neighborhood Security Meeting</h4>
<p class="text-sm text-on-surface-variant flex items-center gap-1">
<span class="material-symbols-outlined text-[16px]" data-icon="schedule">schedule</span>
                                        19:30 PM - Pos Satpam
                                    </p>
</div>
</div>
</div>
<button class="w-full mt-6 bg-surface-container-highest text-on-surface rounded-full py-2 px-4 font-semibold text-sm hover:bg-surface-dim transition-colors no-border">
                            Full Calendar
                        </button>
</div>
</div>
</div>
</div>
</main>
</body></html>


<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Resident Directory - Civic Curator</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Public+Sans:wght@400;500;700;900&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "surface": "#f8f9fa",
                        "on-secondary": "#ffffff",
                        "surface-container-low": "#f3f4f5",
                        "tertiary-fixed-dim": "#ffb595",
                        "surface-container-high": "#e7e8e9",
                        "secondary-fixed": "#cfe6f2",
                        "primary": "#00408b",
                        "on-error-container": "#93000a",
                        "on-secondary-container": "#526772",
                        "surface-tint": "#0e5bbb",
                        "on-primary-fixed": "#001a40",
                        "on-secondary-fixed": "#071e27",
                        "outline": "#727784",
                        "primary-fixed": "#d7e2ff",
                        "on-tertiary-container": "#ffc5ac",
                        "error": "#ba1a1a",
                        "on-surface-variant": "#424752",
                        "on-tertiary": "#ffffff",
                        "on-error": "#ffffff",
                        "background": "#f8f9fa",
                        "secondary-container": "#cfe6f2",
                        "secondary": "#4c616c",
                        "surface-container-lowest": "#ffffff",
                        "outline-variant": "#c2c6d4",
                        "inverse-on-surface": "#f0f1f2",
                        "surface-container": "#edeeef",
                        "surface-dim": "#d9dadb",
                        "surface-variant": "#e1e3e4",
                        "surface-bright": "#f8f9fa",
                        "surface-container-highest": "#e1e3e4",
                        "on-surface": "#191c1d",
                        "on-background": "#191c1d",
                        "tertiary": "#752b00",
                        "inverse-primary": "#acc7ff",
                        "inverse-surface": "#2e3132",
                        "on-secondary-fixed-variant": "#354a53",
                        "on-primary-fixed-variant": "#004492",
                        "tertiary-container": "#9b3c01",
                        "secondary-fixed-dim": "#b4cad6",
                        "primary-fixed-dim": "#acc7ff",
                        "on-primary-container": "#bed2ff",
                        "on-primary": "#ffffff",
                        "on-tertiary-fixed": "#360f00",
                        "on-tertiary-fixed-variant": "#7c2e00",
                        "primary-container": "#0057b7",
                        "tertiary-fixed": "#ffdbcd",
                        "error-container": "#ffdad6"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.125rem",
                        "lg": "0.25rem",
                        "xl": "0.5rem",
                        "full": "0.75rem"
                    },
                    "spacing": {},
                    "fontFamily": {
                        "headline": ["Public Sans"],
                        "body": ["Public Sans"],
                        "label": ["Public Sans"]
                    }
                },
            },
        }
    </script>
<style>
        body { font-family: 'Public Sans', sans-serif; }
    </style>
</head>
<body class="bg-surface text-on-surface antialiased min-h-screen flex flex-col md:flex-row">
<!-- SideNavBar (Hidden on Mobile) -->
<nav class="hidden md:flex h-screen w-72 fixed left-0 top-0 z-50 bg-slate-50 dark:bg-slate-900 bg-slate-100 dark:bg-slate-800 border-none flat no-shadow flex flex-col gap-y-2 py-6 h-full shadow-2xl shadow-blue-900/10 font-['Public_Sans'] text-sm font-medium text-blue-700 dark:text-blue-400 tap-highlight-transparent transform duration-200">
<div class="px-6 mb-8">
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container">
<span class="material-symbols-outlined">maps_home_work</span>
</div>
<div>
<h1 class="text-lg font-black text-blue-800 dark:text-blue-100">Neighborhood Hub</h1>
<p class="text-xs text-on-surface-variant">RT/RW Management</p>
</div>
</div>
</div>
<div class="flex-1 px-4 flex flex-col gap-2">
<a class="flex items-center gap-3 text-slate-600 dark:text-slate-400 px-4 py-3 mx-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-700 dark:hover:text-blue-300 rounded-full transition-all" href="#">
<span class="material-symbols-outlined">dashboard</span>
<span>Dashboard</span>
</a>
<a class="flex items-center gap-3 bg-blue-600 dark:bg-blue-500 text-white rounded-full mx-2 my-1 px-4 py-3 shadow-lg shadow-blue-500/30" href="#">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">group</span>
<span>Resident Directory</span>
</a>
<a class="flex items-center gap-3 text-slate-600 dark:text-slate-400 px-4 py-3 mx-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-700 dark:hover:text-blue-300 rounded-full transition-all" href="#">
<span class="material-symbols-outlined">description</span>
<span>Document Requests</span>
</a>
<a class="flex items-center gap-3 text-slate-600 dark:text-slate-400 px-4 py-3 mx-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-700 dark:hover:text-blue-300 rounded-full transition-all" href="#">
<span class="material-symbols-outlined">analytics</span>
<span>Financial Reports</span>
</a>
</div>
<div class="px-6 mt-auto">
<button class="w-full py-3 px-4 rounded-full bg-gradient-to-r from-primary to-primary-container text-on-primary font-bold shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
<span class="material-symbols-outlined">campaign</span>
                Broadcast Alert
            </button>
</div>
<div class="mt-6 px-4 flex flex-col gap-2 border-t border-outline-variant/15 pt-4 mx-4">
<a class="flex items-center gap-3 text-slate-600 dark:text-slate-400 px-4 py-2 mx-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-700 dark:hover:text-blue-300 rounded-full transition-all text-xs" href="#">
<span class="material-symbols-outlined text-sm">settings</span>
<span>Settings</span>
</a>
<a class="flex items-center gap-3 text-slate-600 dark:text-slate-400 px-4 py-2 mx-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-700 dark:hover:text-blue-300 rounded-full transition-all text-xs" href="#">
<span class="material-symbols-outlined text-sm">contact_support</span>
<span>Support</span>
</a>
</div>
</nav>
<!-- Main Content Area -->
<main class="flex-1 md:ml-72 flex flex-col min-h-screen">
<!-- TopAppBar (Mobile & Web) -->
<header class="docked full-width top-0 sticky z-40 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl no-border shadow-sm shadow-blue-900/5 shadow-[0_12px_40px_rgba(25,28,29,0.06)] flex justify-between items-center px-8 py-4 w-full font-['Public_Sans'] tracking-tight antialiased">
<div class="flex items-center gap-4">
<button class="md:hidden text-primary">
<span class="material-symbols-outlined text-2xl">menu</span>
</button>
<h2 class="text-xl font-bold text-blue-900 dark:text-blue-200 tracking-tighter">Civic Curator</h2>
</div>
<div class="flex-1 max-w-md mx-8 hidden md:block">
<div class="relative bg-surface-container-high rounded-full overflow-hidden flex items-center px-4 py-2 focus-within:ring-2 focus-within:ring-primary focus-within:bg-surface-container-lowest transition-all">
<span class="material-symbols-outlined text-on-surface-variant mr-2">search</span>
<input class="bg-transparent border-none outline-none w-full text-sm placeholder:text-on-surface-variant/70 focus:ring-0 p-0 text-on-surface" placeholder="Search residents..." type="text"/>
</div>
</div>
<div class="flex items-center gap-4 text-blue-700 dark:text-blue-400">
<button class="hover:bg-slate-100/50 dark:hover:bg-slate-800/50 transition-colors p-2 rounded-full scale-98 active:opacity-80 transition-all duration-300">
<span class="material-symbols-outlined">notifications</span>
</button>
<button class="hover:bg-slate-100/50 dark:hover:bg-slate-800/50 transition-colors p-2 rounded-full scale-98 active:opacity-80 transition-all duration-300">
<span class="material-symbols-outlined">help_outline</span>
</button>
<img alt="Administrator profile photo" class="w-10 h-10 rounded-full border border-outline-variant/15 object-cover" data-alt="professional headshot of a man in a blue shirt smiling against a light gray background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3YsO9_6hXQ_FTdO5fU9WSfZWmceKCDnVC0eCAdBOQrAJIa29KXqCGycz9NJOgDCGUa6zQGsiDJdmHlpCHmYWDwJXJ0WzoyibGBMrBRZbI2TXouK1Fbmi51Sx13PNUbhAAYK4hxaY50Rd1vw60hFqzMJJzHA6XsC2VTnF7CBESYmTHOrc1zZhRuDJNOhFqS654bSWRspAnhfjN2kCxbhXhYDsO3R4yAlUcL8gVidPkyXoBlod0Mce7UwPYIoDxr6VRRiAZXGlEnNqs"/>
</div>
</header>
<!-- Canvas -->
<div class="flex-1 p-6 md:p-10 bg-surface">
<!-- Page Header -->
<div class="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
<div>
<h1 class="text-3xl font-bold text-on-surface mb-2 tracking-tight">Resident Directory</h1>
<p class="text-on-surface-variant text-sm">Manage and view all registered individuals in the neighborhood.</p>
</div>
<div class="flex gap-3 w-full md:w-auto">
<button class="flex-1 md:flex-none flex items-center justify-center gap-2 bg-surface-container-highest text-on-surface px-4 py-2 rounded-full text-sm font-medium hover:bg-surface-dim transition-colors">
<span class="material-symbols-outlined text-sm">filter_list</span>
                        Filters
                    </button>
<button class="flex-1 md:flex-none flex items-center justify-center gap-2 bg-surface-container-highest text-on-surface px-4 py-2 rounded-full text-sm font-medium hover:bg-surface-dim transition-colors">
<span class="material-symbols-outlined text-sm">download</span>
                        Export
                    </button>
<button class="flex-1 md:flex-none flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary-container text-on-primary px-5 py-2 rounded-full text-sm font-bold shadow-sm shadow-primary/20 hover:opacity-90 transition-opacity">
<span class="material-symbols-outlined text-sm">person_add</span>
                        Add Resident
                    </button>
</div>
</div>
<!-- Filters Section -->
<div class="bg-surface-container-low p-4 rounded-xl mb-8 flex flex-wrap gap-4 items-center">
<div class="flex items-center gap-2">
<span class="text-sm font-medium text-on-surface-variant">Block:</span>
<select class="bg-surface-container-lowest border-none rounded-lg text-sm py-1.5 pl-3 pr-8 text-on-surface focus:ring-2 focus:ring-primary/50">
<option>All Blocks</option>
<option>Block A</option>
<option>Block B</option>
<option>Block C</option>
</select>
</div>
<div class="flex items-center gap-2">
<span class="text-sm font-medium text-on-surface-variant">Status:</span>
<select class="bg-surface-container-lowest border-none rounded-lg text-sm py-1.5 pl-3 pr-8 text-on-surface focus:ring-2 focus:ring-primary/50">
<option>All Statuses</option>
<option>Permanent Resident</option>
<option>Temporary</option>
</select>
</div>
<div class="md:hidden w-full relative bg-surface-container-lowest rounded-full overflow-hidden flex items-center px-4 py-2 mt-2">
<span class="material-symbols-outlined text-on-surface-variant mr-2 text-sm">search</span>
<input class="bg-transparent border-none outline-none w-full text-sm placeholder:text-on-surface-variant/70 focus:ring-0 p-0 text-on-surface" placeholder="Search..." type="text"/>
</div>
</div>
<!-- Data Table Card -->
<div class="bg-surface-container-lowest rounded-xl shadow-[0_4px_20px_rgba(25,28,29,0.03)] overflow-hidden">
<div class="overflow-x-auto">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-surface-container-low text-on-surface-variant text-xs uppercase tracking-wider font-semibold">
<th class="p-4 rounded-tl-xl">Resident Info</th>
<th class="p-4 hidden sm:table-cell">Address</th>
<th class="p-4 hidden md:table-cell">Contact</th>
<th class="p-4">Status</th>
<th class="p-4 rounded-tr-xl text-right">Actions</th>
</tr>
</thead>
<tbody class="text-sm divide-y divide-outline-variant/10">
<!-- Row 1 -->
<tr class="hover:bg-surface-container-low/50 transition-colors group">
<td class="p-4">
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-bold text-sm">
                                            AS
                                        </div>
<div>
<div class="font-medium text-on-surface">Ahmad Setiawan</div>
<div class="text-xs text-on-surface-variant">Male, 45</div>
</div>
</div>
</td>
<td class="p-4 hidden sm:table-cell">
<div class="text-on-surface">Block A, No. 12</div>
<div class="text-xs text-on-surface-variant">Jl. Mawar Indah</div>
</td>
<td class="p-4 hidden md:table-cell text-on-surface-variant">
                                    0812-3456-7890
                                </td>
<td class="p-4">
<span class="inline-flex items-center px-2 py-1 rounded-sm bg-primary-fixed text-on-primary-fixed text-xs font-medium">
                                        Resident
                                    </span>
</td>
<td class="p-4 text-right">
<div class="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
<button class="p-1.5 text-primary hover:bg-primary-fixed rounded-lg transition-colors" title="Edit">
<span class="material-symbols-outlined text-sm">edit</span>
</button>
<button class="p-1.5 text-primary hover:bg-primary-fixed rounded-lg transition-colors" title="View Details">
<span class="material-symbols-outlined text-sm">visibility</span>
</button>
</div>
</td>
</tr>
<!-- Row 2 -->
<tr class="hover:bg-surface-container-low/50 transition-colors group">
<td class="p-4">
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-full bg-tertiary-container text-on-tertiary-container flex items-center justify-center font-bold text-sm">
                                            BW
                                        </div>
<div>
<div class="font-medium text-on-surface">Budi Wijaya</div>
<div class="text-xs text-on-surface-variant">Male, 32</div>
</div>
</div>
</td>
<td class="p-4 hidden sm:table-cell">
<div class="text-on-surface">Block B, No. 05</div>
<div class="text-xs text-on-surface-variant">Jl. Melati</div>
</td>
<td class="p-4 hidden md:table-cell text-on-surface-variant">
                                    0856-1122-3344
                                </td>
<td class="p-4">
<span class="inline-flex items-center px-2 py-1 rounded-sm bg-secondary-container text-on-secondary-container text-xs font-medium">
                                        Temporary
                                    </span>
</td>
<td class="p-4 text-right">
<div class="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
<button class="p-1.5 text-primary hover:bg-primary-fixed rounded-lg transition-colors" title="Edit">
<span class="material-symbols-outlined text-sm">edit</span>
</button>
<button class="p-1.5 text-primary hover:bg-primary-fixed rounded-lg transition-colors" title="View Details">
<span class="material-symbols-outlined text-sm">visibility</span>
</button>
</div>
</td>
</tr>
<!-- Row 3 -->
<tr class="hover:bg-surface-container-low/50 transition-colors group">
<td class="p-4">
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold text-sm">
                                            CS
                                        </div>
<div>
<div class="font-medium text-on-surface">Citra Sari</div>
<div class="text-xs text-on-surface-variant">Female, 28</div>
</div>
</div>
</td>
<td class="p-4 hidden sm:table-cell">
<div class="text-on-surface">Block A, No. 15</div>
<div class="text-xs text-on-surface-variant">Jl. Mawar Indah</div>
</td>
<td class="p-4 hidden md:table-cell text-on-surface-variant">
                                    0811-9988-7766
                                </td>
<td class="p-4">
<span class="inline-flex items-center px-2 py-1 rounded-sm bg-primary-fixed text-on-primary-fixed text-xs font-medium">
                                        Resident
                                    </span>
</td>
<td class="p-4 text-right">
<div class="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
<button class="p-1.5 text-primary hover:bg-primary-fixed rounded-lg transition-colors" title="Edit">
<span class="material-symbols-outlined text-sm">edit</span>
</button>
<button class="p-1.5 text-primary hover:bg-primary-fixed rounded-lg transition-colors" title="View Details">
<span class="material-symbols-outlined text-sm">visibility</span>
</button>
</div>
</td>
</tr>
</tbody>
</table>
</div>
<!-- Pagination Footer -->
<div class="bg-surface-container-low p-4 flex items-center justify-between text-sm text-on-surface-variant">
<div>Showing 1 to 3 of 124 residents</div>
<div class="flex gap-2">
<button class="px-3 py-1 rounded bg-surface-container-highest hover:bg-surface-dim transition-colors disabled:opacity-50" disabled="">Prev</button>
<button class="px-3 py-1 rounded bg-surface-container-highest hover:bg-surface-dim transition-colors">Next</button>
</div>
</div>
</div>
</div>
</main>
</body></html>

<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Document Requests - Civic Curator</title>
<!-- Google Fonts: Public Sans -->
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Public+Sans:wght@300;400;500;600;700;800;900&amp;display=swap" rel="stylesheet"/>
<!-- Material Symbols -->
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<!-- Tailwind CSS -->
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              colors: {
                "surface": "#f8f9fa",
                "on-secondary": "#ffffff",
                "surface-container-low": "#f3f4f5",
                "tertiary-fixed-dim": "#ffb595",
                "surface-container-high": "#e7e8e9",
                "secondary-fixed": "#cfe6f2",
                "primary": "#00408b",
                "on-error-container": "#93000a",
                "on-secondary-container": "#526772",
                "surface-tint": "#0e5bbb",
                "on-primary-fixed": "#001a40",
                "on-secondary-fixed": "#071e27",
                "outline": "#727784",
                "primary-fixed": "#d7e2ff",
                "on-tertiary-container": "#ffc5ac",
                "error": "#ba1a1a",
                "on-surface-variant": "#424752",
                "on-tertiary": "#ffffff",
                "on-error": "#ffffff",
                "background": "#f8f9fa",
                "secondary-container": "#cfe6f2",
                "secondary": "#4c616c",
                "surface-container-lowest": "#ffffff",
                "outline-variant": "#c2c6d4",
                "inverse-on-surface": "#f0f1f2",
                "surface-container": "#edeeef",
                "surface-dim": "#d9dadb",
                "surface-variant": "#e1e3e4",
                "surface-bright": "#f8f9fa",
                "surface-container-highest": "#e1e3e4",
                "on-surface": "#191c1d",
                "on-background": "#191c1d",
                "tertiary": "#752b00",
                "inverse-primary": "#acc7ff",
                "inverse-surface": "#2e3132",
                "on-secondary-fixed-variant": "#354a53",
                "on-primary-fixed-variant": "#004492",
                "tertiary-container": "#9b3c01",
                "secondary-fixed-dim": "#b4cad6",
                "primary-fixed-dim": "#acc7ff",
                "on-primary-container": "#bed2ff",
                "on-primary": "#ffffff",
                "on-tertiary-fixed": "#360f00",
                "on-tertiary-fixed-variant": "#7c2e00",
                "primary-container": "#0057b7",
                "tertiary-fixed": "#ffdbcd",
                "error-container": "#ffdad6"
              },
              borderRadius: {
                "DEFAULT": "0.125rem",
                "lg": "0.25rem",
                "xl": "0.5rem",
                "full": "0.75rem"
              },
              fontFamily: {
                "headline": ["Public Sans", "sans-serif"],
                "body": ["Public Sans", "sans-serif"],
                "label": ["Public Sans", "sans-serif"]
              }
            }
          }
        }
    </script>
<style>
        body { font-family: 'Public Sans', sans-serif; }
    </style>
</head>
<body class="bg-surface text-on-surface antialiased flex h-screen overflow-hidden">
<!-- SideNavBar Component -->
<nav class="hidden md:flex flex-col gap-y-2 py-6 h-full shadow-2xl shadow-blue-900/10 bg-slate-50 border-none w-72 fixed left-0 top-0 z-50 font-['Public_Sans'] text-sm font-medium">
<!-- Header -->
<div class="px-6 mb-8 flex items-center gap-4">
<div class="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary-container flex items-center justify-center text-on-primary shadow-[0_12px_40px_rgba(25,28,29,0.06)]">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">location_city</span>
</div>
<div>
<h1 class="text-lg font-black text-blue-800 tracking-tight">Neighborhood Hub</h1>
<p class="text-slate-500 text-xs mt-0.5">RT/RW Management</p>
</div>
</div>
<!-- CTA -->
<div class="px-4 mb-6">
<button class="w-full bg-gradient-to-r from-primary to-primary-container text-on-primary rounded-full py-3 px-4 font-bold shadow-[0_12px_40px_rgba(25,28,29,0.06)] flex justify-center items-center gap-2 tap-highlight-transparent transform duration-200 hover:opacity-90">
<span class="material-symbols-outlined">campaign</span>
                Broadcast Alert
            </button>
</div>
<!-- Main Tabs -->
<div class="flex-1 flex flex-col gap-1">
<a class="text-slate-600 px-4 py-3 mx-2 hover:bg-blue-50 hover:text-blue-700 rounded-full transition-all flex items-center gap-3 tap-highlight-transparent transform duration-200" href="#">
<span class="material-symbols-outlined">dashboard</span>
                Dashboard
            </a>
<a class="text-slate-600 px-4 py-3 mx-2 hover:bg-blue-50 hover:text-blue-700 rounded-full transition-all flex items-center gap-3 tap-highlight-transparent transform duration-200" href="#">
<span class="material-symbols-outlined">group</span>
                Resident Directory
            </a>
<!-- Active Tab -->
<a class="bg-blue-600 text-white rounded-full mx-2 my-1 px-4 py-3 shadow-lg shadow-blue-500/30 flex items-center gap-3 tap-highlight-transparent transform duration-200" href="#">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">description</span>
                Document Requests
            </a>
<a class="text-slate-600 px-4 py-3 mx-2 hover:bg-blue-50 hover:text-blue-700 rounded-full transition-all flex items-center gap-3 tap-highlight-transparent transform duration-200" href="#">
<span class="material-symbols-outlined">analytics</span>
                Financial Reports
            </a>
</div>
<!-- Footer Tabs -->
<div class="mt-auto flex flex-col gap-1 pt-4 border-t-0">
<a class="text-slate-600 px-4 py-3 mx-2 hover:bg-blue-50 hover:text-blue-700 rounded-full transition-all flex items-center gap-3 tap-highlight-transparent transform duration-200" href="#">
<span class="material-symbols-outlined">settings</span>
                Settings
            </a>
<a class="text-slate-600 px-4 py-3 mx-2 hover:bg-blue-50 hover:text-blue-700 rounded-full transition-all flex items-center gap-3 tap-highlight-transparent transform duration-200" href="#">
<span class="material-symbols-outlined">contact_support</span>
                Support
            </a>
</div>
</nav>
<!-- Main Content Area Wrapper -->
<div class="flex-1 flex flex-col md:ml-72 h-full overflow-hidden">
<!-- TopAppBar Component -->
<header class="flex justify-between items-center px-8 py-4 w-full bg-white/80 backdrop-blur-xl font-['Public_Sans'] tracking-tight antialiased sticky top-0 z-40 full-width docked shadow-[0_12px_40px_rgba(25,28,29,0.06)] no-border">
<!-- Brand / Search -->
<div class="flex items-center gap-8">
<span class="text-xl font-bold text-blue-900 tracking-tighter">Civic Curator</span>
<div class="hidden lg:flex items-center bg-surface-container-low rounded-full px-4 py-2 w-64 transition-colors hover:bg-surface-container">
<span class="material-symbols-outlined text-outline mr-2 text-sm">search</span>
<input class="bg-transparent border-none focus:ring-0 text-sm text-on-surface w-full placeholder-on-surface-variant p-0" placeholder="Search records..." type="text"/>
</div>
</div>
<!-- Actions -->
<div class="flex items-center gap-4">
<button class="text-slate-500 hover:bg-slate-100/50 rounded-full p-2 transition-colors scale-98 active:opacity-80 duration-300">
<span class="material-symbols-outlined">notifications</span>
</button>
<button class="text-slate-500 hover:bg-slate-100/50 rounded-full p-2 transition-colors scale-98 active:opacity-80 duration-300">
<span class="material-symbols-outlined">help_outline</span>
</button>
<div class="w-10 h-10 rounded-full overflow-hidden ml-2 ring-2 ring-transparent hover:ring-primary-container transition-all cursor-pointer">
<img alt="Administrator profile photo" class="w-full h-full object-cover" data-alt="close-up portrait of a professional man in a bright office environment, warm natural lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDn088X1KE1bhrVyjcOyJsQv8dFtGfoUcUQIqnWgnFdjknujJ5fztNLNGXOvKGbKXZYytHMzKuZA1zOJVeiQCYZO5WXqjbdtbjep6gADSfo_YKBSsV1DjnyTFaLODZ9ROt1VR9fOsaIirQ5P4tPOgcwVSyyiYe3kJGGTFg673G13mc4irieAUDMjEs07kOY7kpSKzr9UqzQtnGVaNdADhLwFNszhsVAfnzTA8UZBZjitV0Z45_A9i43WaLc-DLdsYUeQEYdRmVVg8he"/>
</div>
</div>
</header>
<!-- Scrollable Canvas -->
<main class="flex-1 overflow-y-auto p-8 lg:p-12">
<!-- Page Header & Actions -->
<div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
<div>
<h2 class="text-4xl font-extrabold text-primary tracking-tight mb-2">Document Requests</h2>
<p class="text-on-surface-variant text-lg">Manage and process resident applications for official letters.</p>
</div>
<button class="bg-gradient-to-r from-primary to-primary-container text-on-primary rounded-full px-8 py-3.5 font-bold shadow-[0_12px_40px_rgba(25,28,29,0.06)] flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
<span class="material-symbols-outlined">add</span>
                    New Request
                </button>
</div>
<!-- Summary Bento Grid -->
<div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
<!-- Stat Card 1 -->
<div class="bg-surface-container-low rounded-[1.5rem] p-8 flex flex-col justify-between relative overflow-hidden">
<div class="absolute -right-6 -top-6 w-32 h-32 bg-primary/5 rounded-full blur-2xl pointer-events-none"></div>
<p class="text-on-surface-variant font-medium mb-4">Pending Approval</p>
<div class="flex items-end gap-3">
<span class="text-5xl font-black text-primary tracking-tighter">12</span>
<span class="text-sm font-medium text-error flex items-center mb-1">
<span class="material-symbols-outlined text-sm mr-1">trending_up</span> +3 today
                        </span>
</div>
</div>
<!-- Stat Card 2 -->
<div class="bg-surface-container-low rounded-[1.5rem] p-8 flex flex-col justify-between">
<p class="text-on-surface-variant font-medium mb-4">Processed This Week</p>
<div class="flex items-end gap-3">
<span class="text-5xl font-black text-on-surface tracking-tighter">48</span>
</div>
</div>
<!-- Stat Card 3 -->
<div class="bg-surface-container-low rounded-[1.5rem] p-8 flex flex-col justify-between">
<p class="text-on-surface-variant font-medium mb-4">Avg. Processing Time</p>
<div class="flex items-end gap-3">
<span class="text-5xl font-black text-on-surface tracking-tighter">1.2<span class="text-2xl font-bold text-on-surface-variant tracking-normal">d</span></span>
</div>
</div>
</div>
<!-- Main Request List Area (Tonal Nesting) -->
<div class="bg-surface-container-low rounded-[2rem] p-4 md:p-8">
<!-- Section Header / Tabs -->
<div class="flex items-center justify-between mb-8 px-2">
<div class="flex gap-6">
<button class="text-primary font-bold border-b-2 border-primary pb-2 px-1">Needs Action</button>
<button class="text-on-surface-variant font-medium hover:text-on-surface transition-colors pb-2 px-1">Recently Processed</button>
</div>
<button class="text-primary flex items-center gap-1 text-sm font-semibold hover:bg-primary/5 px-3 py-1.5 rounded-full transition-colors">
<span class="material-symbols-outlined text-sm">filter_list</span>
                        Filter
                    </button>
</div>
<!-- Request Cards Stack -->
<div class="flex flex-col gap-4">
<!-- Card 1 (Pending) -->
<div class="bg-surface-container-lowest rounded-xl p-6 shadow-[0_4px_20px_rgba(25,28,29,0.02)] flex flex-col xl:flex-row xl:items-center justify-between gap-6 hover:shadow-[0_8px_30px_rgba(25,28,29,0.05)] transition-shadow">
<div class="flex items-start gap-5">
<div class="w-12 h-12 rounded-full bg-secondary-container text-secondary flex items-center justify-center shrink-0">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">assignment</span>
</div>
<div>
<div class="flex items-center gap-3 mb-1">
<h3 class="text-lg font-bold text-on-surface">Budi Santoso</h3>
<span class="bg-secondary-container text-on-secondary-container rounded-sm px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider">Pending</span>
</div>
<p class="text-primary font-semibold text-sm mb-1">Surat Pengantar Domisili</p>
<div class="flex items-center text-xs text-on-surface-variant gap-4">
<span class="flex items-center gap-1"><span class="material-symbols-outlined text-[14px]">calendar_today</span> Oct 24, 2023</span>
<span class="flex items-center gap-1"><span class="material-symbols-outlined text-[14px]">home</span> Blok A2 / No. 14</span>
</div>
</div>
</div>
<div class="flex items-center gap-3 ml-17 xl:ml-0">
<button class="text-error font-semibold px-5 py-2.5 rounded-full hover:bg-error-container/50 transition-colors text-sm">Reject</button>
<button class="bg-gradient-to-r from-primary to-primary-container text-on-primary font-bold px-6 py-2.5 rounded-full shadow-md hover:opacity-90 transition-opacity text-sm">Approve</button>
</div>
</div>
<!-- Card 2 (Pending) -->
<div class="bg-surface-container-lowest rounded-xl p-6 shadow-[0_4px_20px_rgba(25,28,29,0.02)] flex flex-col xl:flex-row xl:items-center justify-between gap-6 hover:shadow-[0_8px_30px_rgba(25,28,29,0.05)] transition-shadow">
<div class="flex items-start gap-5">
<div class="w-12 h-12 rounded-full bg-secondary-container text-secondary flex items-center justify-center shrink-0">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">assured_workload</span>
</div>
<div>
<div class="flex items-center gap-3 mb-1">
<h3 class="text-lg font-bold text-on-surface">Siti Aminah</h3>
<span class="bg-secondary-container text-on-secondary-container rounded-sm px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider">Pending</span>
</div>
<p class="text-primary font-semibold text-sm mb-1">Surat Keterangan Tidak Mampu (SKTM)</p>
<div class="flex items-center text-xs text-on-surface-variant gap-4">
<span class="flex items-center gap-1"><span class="material-symbols-outlined text-[14px]">calendar_today</span> Oct 23, 2023</span>
<span class="flex items-center gap-1"><span class="material-symbols-outlined text-[14px]">home</span> Blok C1 / No. 05</span>
</div>
</div>
</div>
<div class="flex items-center gap-3 ml-17 xl:ml-0">
<button class="text-error font-semibold px-5 py-2.5 rounded-full hover:bg-error-container/50 transition-colors text-sm">Reject</button>
<button class="bg-gradient-to-r from-primary to-primary-container text-on-primary font-bold px-6 py-2.5 rounded-full shadow-md hover:opacity-90 transition-opacity text-sm">Approve</button>
</div>
</div>
<!-- Card 3 (Completed / Reference) -->
<div class="bg-surface-container-lowest/60 rounded-xl p-6 shadow-[0_4px_20px_rgba(25,28,29,0.01)] flex flex-col xl:flex-row xl:items-center justify-between gap-6 opacity-80">
<div class="flex items-start gap-5">
<div class="w-12 h-12 rounded-full bg-surface-container text-outline flex items-center justify-center shrink-0">
<span class="material-symbols-outlined">badge</span>
</div>
<div>
<div class="flex items-center gap-3 mb-1">
<h3 class="text-lg font-bold text-on-surface">Ahmad Yani</h3>
<span class="bg-primary-fixed text-on-primary-fixed rounded-sm px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider">Completed</span>
</div>
<p class="text-on-surface-variant font-semibold text-sm mb-1">Surat Pengantar SKCK</p>
<div class="flex items-center text-xs text-on-surface-variant gap-4">
<span class="flex items-center gap-1"><span class="material-symbols-outlined text-[14px]">calendar_today</span> Oct 21, 2023</span>
<span class="flex items-center gap-1"><span class="material-symbols-outlined text-[14px]">home</span> Blok B3 / No. 22</span>
</div>
</div>
</div>
<div class="flex items-center gap-3 ml-17 xl:ml-0">
<button class="text-primary font-semibold px-5 py-2.5 rounded-full hover:bg-primary/5 transition-colors text-sm flex items-center gap-2">
                                View Record <span class="material-symbols-outlined text-sm">arrow_forward</span>
</button>
</div>
</div>
</div>
<!-- Pagination / Load More -->
<div class="mt-8 text-center">
<button class="text-primary font-semibold text-sm hover:underline underline-offset-4">Load Older Requests</button>
</div>
</div>
<div class="h-24"></div> <!-- Bottom padding -->
</main>
</div>
</body></html>