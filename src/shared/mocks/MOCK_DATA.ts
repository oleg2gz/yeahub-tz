export const MOCK_QUESTION = {
  id: 148,
  title: 'Можете объяснить концепцию Virtual DOM в React?',
  slug: 'mozhete-obyasnit-kontseptsiyu-virtual-dom-v-react',
  description:
    'Вопрос проверяет понимание одного из основных механизмов React, который делает его быстрым — виртуального DOM.',
  code: null,
  imageSrc: null,
  keywords: ['react', 'vdom', 'virtual dom', 'реакт'],
  longAnswer:
    '<p><strong>Virtual DOM</strong> (виртуальный DOM) — это концепция, реализованная в React, представляющая собой легковесную копию реального DOM. Вместо того чтобы напрямую манипулировать реальным DOM при каждом изменении состояния, React сначала обновляет виртуальный DOM. После этого React сравнивает виртуальный DOM с предыдущим состоянием (это называется <strong>дифференциация</strong>) и вычисляет минимальные изменения, которые нужно внести в реальный DOM.</p><h4>&nbsp;</h4><h4>Почему Virtual DOM важен?</h4><p><strong>- Производительность</strong>: Реальный DOM — это достаточно дорогая операция с точки зрения производительности, так как любое изменение требует пересчёта и перерисовки всей страницы. Виртуальный DOM помогает минимизировать эти операции, обновляя только те элементы, которые действительно изменились.</p><p><strong>- Оптимизация обновлений</strong>: Вместо того чтобы перерисовывать весь интерфейс, React обновляет только те элементы, которые были изменены. Это делает работу интерфейса более плавной и быстрой.</p><h4>&nbsp;</h4><h4>Как работает Virtual DOM в React?</h4><p><strong>- Обновление состояния: </strong>Когда пользователь взаимодействует с приложением и изменяется состояние, React сначала обновляет виртуальный DOM, который является копией текущего состояния реального DOM.</p><p><strong>- Сравнение (дифференциация): </strong>React затем сравнивает новое состояние виртуального DOM с предыдущим. Это сравнение позволяет React точно понять, какие элементы на странице изменились.</p><p><strong>- Обновление реального DOM: </strong>После вычисления различий React минимизирует изменения в реальном DOM, применяя только те обновления, которые действительно необходимы, что значительно повышает производительность.</p><h4>&nbsp;</h4><h4>Пример работы Virtual DOM</h4><p>Предположим, у нас есть компонент с состоянием, которое меняется при клике на кнопку:</p><pre style="border-radius: 12px; border: 1px solid #FDF4FF; padding: 20px; margin: 20px 0; background: linear-gradient(180deg, #FFFFFF 0%, #E8DAFF 100%);"><code class="language-plaintext" style="border-radius: 12px; border: none; padding: 0; background: none;">import React, { useState } from "react";\n\nfunction Counter() {\n  const [count, setCount] = useState(0);\n\n  return (\n    &lt;div&gt;\n      &lt;p&gt;{count}&lt;/p&gt;\n      &lt;button onClick={() =&gt; setCount(count + 1)}&gt;Увеличить&lt;/button&gt;\n    &lt;/div&gt;\n  );\n}</code></pre><p>- Когда пользователь нажимает на кнопку, состояние <code style="border-radius: 12px; padding: 1.5px 5px; background: linear-gradient(180deg, #FFFFFF 0%, #E8DAFF 100%);">count</code> обновляется.</p><p>- React обновляет виртуальный DOM, где изменяется только текст в элементе <code style="border-radius: 12px; padding: 1.5px 5px; background: linear-gradient(180deg, #FFFFFF 0%, #E8DAFF 100%);">&lt;p&gt;</code>.</p><p>- Затем React сравнивает новый виртуальный DOM с предыдущим и видит, что только текст внутри <code style="border-radius: 12px; padding: 1.5px 5px; background: linear-gradient(180deg, #FFFFFF 0%, #E8DAFF 100%);">&lt;p&gt;</code> изменился.</p><p>- React обновляет реальный DOM, изменяя только текст внутри этого элемента, а не перерисовывая всю страницу.</p><h4>&nbsp;</h4><h4>Преимущества Virtual DOM:</h4><p><strong>- Скорость</strong>: Обновления реального DOM требуют затратных операций, таких как перерисовка элементов, изменение их состояния и изменение структуры. Виртуальный DOM сокращает количество этих операций, делая приложение быстрее.</p><p><strong>- Меньше ошибок</strong>: Дифференциация между виртуальным и реальным DOM помогает избежать ошибок, связанных с несоответствием состояния интерфейса.</p><p><strong>- Упрощение работы с компонентами</strong>: React автоматически следит за состоянием компонентов и обновляет только те части UI, которые были изменены. Это позволяет разработчикам сосредоточиться на логике компонента, не беспокоясь о сложной оптимизации обновлений.</p><h4>&nbsp;</h4><h4>Пояснение через пример:</h4><p>Предположим, что мы изменяем список:</p><pre style="border-radius: 12px; border: 1px solid #FDF4FF; padding: 20px; margin: 20px 0; background: linear-gradient(180deg, #FFFFFF 0%, #E8DAFF 100%);"><code class="language-plaintext" style="border-radius: 12px; border: none; padding: 0; background: none;">import React, { useState } from "react";\n\nfunction ItemList() {\n  const [items, setItems] = useState(["apple", "banana", "cherry"]);\n\n  const addItem = () =&gt; {\n    setItems([...items, "orange"]);\n  };\n\n  return (\n    &lt;div&gt;\n      &lt;ul&gt;\n        {items.map((item, index) =&gt; (\n          &lt;li key={index}&gt;{item}&lt;/li&gt;\n        ))}\n      &lt;/ul&gt;\n      &lt;button onClick={addItem}&gt;Добавить элемент&lt;/button&gt;\n    &lt;/div&gt;\n  );\n}</code></pre><p>- Когда пользователь нажимает кнопку, добавляется новый элемент в список.</p><p>- React обновляет виртуальный DOM, где добавляется новый <code style="border-radius: 12px; padding: 1.5px 5px; background: linear-gradient(180deg, #FFFFFF 0%, #E8DAFF 100%);">&lt;li&gt;</code>.</p><p>- Сравнив новый виртуальный DOM с предыдущим, React обнаруживает только одно изменение — добавление нового элемента в список.</p><p>- Реальный DOM обновляется только с добавлением нового элемента.</p><h4>&nbsp;</h4><p><strong>Virtual DOM</strong> — это ключевая концепция в React, которая помогает повысить производительность за счёт минимизации операций с реальным DOM. С помощью виртуального DOM React обновляет только те части интерфейса, которые изменились, что делает приложения быстрее и более отзывчивыми.</p>',
  shortAnswer:
    '<p><strong>Virtual DOM</strong> — это абстракция реального DOM, которая используется React для улучшения производительности. Вместо того чтобы обновлять реальный DOM напрямую при каждом изменении состояния, React сначала обновляет виртуальный DOM, а затем сравнивает его с предыдущей версией, чтобы минимизировать количество операций с реальным DOM. Этот процесс называется <strong>дифференциацией (reconciliation)</strong>.</p><p>&nbsp;</p><pre class="WLFIG"><code class="language-plaintext">&lt;script src="https://cdn.example.com/library.js"&gt;&lt;/script&gt;</code></pre><p>Пример:</p><p>- React обновляет виртуальный DOM.</p><p>- Он сравнивает его с предыдущим состоянием.</p><p>- Изменяет только те части реального DOM, которые изменились.</p>',
  status: 'public',
  rate: 2,
  complexity: 2,
  createdAt: '2024-10-12T11:29:37.469Z',
  updatedAt: '2025-10-28T12:47:43.433Z',
  createdById: '24f1c404-6665-42d1-8da9-2cd476af107f',
  updatedById: '0a1438a3-1776-43b4-9a95-e60ee6573903',
  createdBy: {
    id: '24f1c404-6665-42d1-8da9-2cd476af107f',
    username: 'aleksejerchenko113',
  },
  updatedBy: {
    id: '0a1438a3-1776-43b4-9a95-e60ee6573903',
    username: 'ruslankuyanec',
  },
  questionTopics: [],
  questionSpecializations: [
    {
      id: 260,
      title: 'Fullstack React + Node.js',
      slug: 'fullstack-react-nodejs',
      description:
        'Fullstack-разработка на React/Next.js и Node.js, включая серверную разработку на Next.js',
      imageSrc: null,
      createdAt: '2026-10-13T09:43:54.769Z',
      updatedAt: '2026-10-13T09:43:54.769Z',
    },
    {
      id: 11,
      title: 'React Frontend Developer',
      slug: 'react-frontend-developer',
      description:
        'React-разработчик — это инженер-программист или веб-разработчик, который занимается фронтендом или дизайном пользовательских интерфейсов, используя библиотеку React',
      imageSrc: null,
      createdAt: '2024-10-03T09:08:10.605Z',
      updatedAt: '2026-09-30T22:20:07.366Z',
    },
  ],
  questionSkills: [
    {
      id: 6,
      title: 'React',
      description:
        'React - библиотека JavaScript для создания пользовательских интерфейсов. Поддерживается Facebook и сообществом разработчиков и компаний.',
      imageSrc:
        'https://e5e684b1-4a6a-4be5-b7ee-b2b678239d61.selstorage.ru/skill/dc42634d-468b-427d-9f7a-ea6d501911c5',
      createdAt: '2024-06-04T13:40:16.610Z',
      updatedAt: '2025-01-18T19:39:52.495Z',
      specializations: [
        {
          id: 11,
          title: 'React Frontend Developer',
          slug: 'react-frontend-developer',
          description:
            'React-разработчик — это инженер-программист или веб-разработчик, который занимается фронтендом или дизайном пользовательских интерфейсов, используя библиотеку React',
          imageSrc: null,
          createdAt: '2024-10-03T09:08:10.605Z',
          updatedAt: '2026-09-30T22:20:07.366Z',
        },
      ],
    },
  ],
}

export const MOCK_SPECS = [
  { id: 1, title: 'UI/UX design' },
  { id: 2, title: 'Frontend developer' },
  { id: 3, title: 'Backend developer' },
  { id: 4, title: 'Fullstack' },
  { id: 5, title: 'Figma' },
  { id: 6, title: 'PHP Backend' },
  { id: 7, title: 'Python Backend' },
  { id: 8, title: 'Java Backend' },
  { id: 9, title: 'Rust Backend' },
  { id: 10, title: '1C Программист' },
  { id: 11, title: 'ИИ Вайбкодинг' },
  { id: 12, title: 'Просто Тунеядец' },
]

export const MOCK_SKILLS = [
  { id: 1, title: 'Figma' },
  { id: 2, title: 'Wireframing' },
  { id: 3, title: 'CSS' },
  { id: 4, title: 'React.js' },
  { id: 5, title: 'HTML' },
  { id: 6, title: 'TypeScript' },
  { id: 7, title: 'Node.js' },
]

export const MOCK_QUESTIONS = {
  total: 1,
  page: 1,
  limit: 10,
  data: [
    {
      id: 1,
      title: 'Event loop',
      slug: 'event-loop',
      description: 'What is Event Loop?',
      code: '',
      imageSrc: '',
      keywords: ['JavaScript'],
      longAnswer: 'test',
      shortAnswer: 'test',
      status: 'public',
      rate: 3,
      complexity: 5,
      createdAt: '',
      updatedAt: '',
      questionSpecializations: [],
      questionSkills: [],
      questionTopics: [],
    },

    {
      id: 2,
      title: 'What is closure?',
      slug: 'closure',
      description: 'Explain closures in JavaScript',
      code: '',
      imageSrc: '',
      keywords: ['JavaScript'],
      longAnswer: 'test',
      shortAnswer: 'test',
      status: 'public',
      rate: 5,
      complexity: 7,
      createdAt: '',
      updatedAt: '',
      questionSpecializations: [],
      questionSkills: [],
      questionTopics: [],
    },

    {
      id: 3,
      title: 'Virtual DOM',
      slug: 'virtual-dom',
      description: 'How Virtual DOM works in React',
      code: '',
      imageSrc: '',
      keywords: ['React'],
      longAnswer: 'test',
      shortAnswer: 'test',
      status: 'public',
      rate: 4,
      complexity: 6,
      createdAt: '',
      updatedAt: '',
      questionSpecializations: [],
      questionSkills: [],
      questionTopics: [],
    },
  ],
}
