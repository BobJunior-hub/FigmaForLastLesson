<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Горный Треккинг</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="font-sans bg-white text-gray-800">

  <!-- Navbar -->
  <header class="absolute w-full z-10">
    <div class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
      <!-- Logo -->
      <div class="text-white font-bold text-xl">🏔️ ГОРНЫЙТУР</div>

      <!-- Links -->
      <nav class="hidden md:flex space-x-8 text-white font-medium">
        <a href="#" class="hover:text-green-300">Главная</a>
        <a href="#" class="hover:text-green-300">Туры</a>
        <a href="#" class="hover:text-green-300">Программы</a>
        <a href="#" class="hover:text-green-300">О нас</a>
        <a href="#" class="hover:text-green-300">Контакты</a>
        <a href="#" class="hover:text-green-300">Блог</a>
      </nav>

      <!-- Button -->
      <a href="#" class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
        Забронировать
      </a>
    </div>
  </header>

  <!-- Hero -->
  <section class="relative h-screen bg-cover bg-center flex items-center justify-center" 
           style="background-image: url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80');">
    <div class="absolute inset-0 bg-black/50"></div>
    <div class="relative z-10 text-center text-white px-4">
      <h1 class="text-3xl md:text-5xl font-bold mb-6">
        НАСЛАДИСЬ ПРОГУЛКОЙ В ГОРАХ <br> С КОМАНДОЙ ЕДИНОМЫШЛЕННИКОВ
      </h1>
      <div class="bg-white p-4 rounded-xl max-w-4xl mx-auto shadow-lg grid md:grid-cols-4 gap-3">
        <input type="text" placeholder="Локация" class="p-2 border rounded-lg">
        <input type="date" class="p-2 border rounded-lg">
        <select class="p-2 border rounded-lg">
          <option>1 человек</option>
          <option>2 человека</option>
          <option>3+ человек</option>
        </select>
        <button class="bg-green-600 text-white rounded-lg px-4 py-2 hover:bg-green-700">Найти тур</button>
      </div>
    </div>
  </section>

  <!-- Explore Section -->
  <section class="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
    <div class="grid grid-cols-2 gap-4">
      <img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80" class="rounded-xl shadow-lg">
      <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80" class="rounded-xl shadow-lg mt-8">
    </div>
    <div>
      <h2 class="text-2xl font-bold mb-4 text-green-600">Исследуй горы</h2>
      <p class="text-gray-600 mb-6">
        Исследуйте все горные массивы мира вместе с нами. Каждый маршрут тщательно проработан, чтобы подарить вам незабываемые впечатления.
      </p>
      <a href="#" class="bg-green-600 text-white px-5 py-3 rounded-lg hover:bg-green-700">Подробнее</a>
    </div>
  </section>

  <!-- Best Programs -->
  <section class="bg-gray-50 py-16">
    <div class="max-w-7xl mx-auto px-6">
      <h2 class="text-2xl font-bold mb-10">Лучшие программы для тебя</h2>
      <div class="grid md:grid-cols-2 gap-10 items-center">
        <ul class="space-y-4">
          <li class="flex items-start space-x-4">
            <span class="bg-green-100 text-green-600 p-2 rounded-lg">✔️</span>
            <p>Опытный гид</p>
          </li>
          <li class="flex items-start space-x-4">
            <span class="bg-green-100 text-green-600 p-2 rounded-lg">✔️</span>
            <p>Безопасный маршрут</p>
          </li>
          <li class="flex items-start space-x-4">
            <span class="bg-green-100 text-green-600 p-2 rounded-lg">✔️</span>
            <p>Гарантия ярких впечатлений</p>
          </li>
        </ul>
        <div class="grid grid-cols-2 gap-4">
          <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80" class="rounded-xl shadow-lg">
          <img src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80" class="rounded-xl shadow-lg mt-8">
        </div>
      </div>
    </div>
  </section>

  <!-- Popular Destinations -->
  <section class="max-w-7xl mx-auto px-6 py-16">
    <h2 class="text-2xl font-bold mb-10">Популярные направления</h2>
    <div class="grid md:grid-cols-3 gap-8">
      <div class="rounded-xl overflow-hidden shadow-lg">
        <img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80" class="w-full h-60 object-cover">
        <div class="p-4">
          <h3 class="text-lg font-bold mb-2">Отдых возле озера</h3>
          <p class="text-sm text-gray-600">2 дня / 1 ночь</p>
        </div>
      </div>
      <div class="rounded-xl overflow-hidden shadow-lg">
        <img src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80" class="w-full h-60 object-cover">
        <div class="p-4">
          <h3 class="text-lg font-bold mb-2">Ночь в горах</h3>
          <p class="text-sm text-gray-600">3 дня / 2 ночи</p>
        </div>
      </div>
      <div class="rounded-xl overflow-hidden shadow-lg">
        <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80" class="w-full h-60 object-cover">
        <div class="p-4">
          <h3 class="text-lg font-bold mb-2">Лето в горах</h3>
          <p class="text-sm text-gray-600">5 дней / 4 ночи</p>
        </div>
      </div>
    </div>
    <div class="text-center mt-8">
      <a href="#" class="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700">Все направления</a>
    </div>
  </section>

</body>
</html>