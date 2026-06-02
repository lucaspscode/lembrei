# Lembrei+ — Next.js + TypeScript

Plataforma escolar de acompanhamento para alunos e professores.

## Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **CSS-in-JS** via inline styles com variáveis CSS globais
- **React Context** para autenticação (substituível por Supabase Auth)

## Estrutura do projeto

```
src/
├── app/
│   ├── layout.tsx        # Root layout com AuthProvider
│   ├── page.tsx          # Roteamento por role (login / aluno / professor)
│   └── globals.css       # Variáveis CSS e reset global
├── components/
│   ├── ui/               # Componentes compartilhados
│   │   ├── LoginPage.tsx
│   │   ├── Topbar.tsx
│   │   ├── Toast.tsx
│   │   ├── StatCard.tsx
│   │   ├── SubjectGrid.tsx
│   │   ├── Calendar.tsx
│   │   └── WppBanner.tsx
│   ├── aluno/            # Componentes exclusivos do aluno
│   │   ├── AlunoDashboard.tsx
│   │   ├── TaskList.tsx
│   │   ├── GradeReport.tsx
│   │   └── NotificationList.tsx
│   └── professor/        # Componentes exclusivos do professor
│       ├── ProfessorDashboard.tsx
│       ├── StudentGrid.tsx
│       ├── GradeInput.tsx
│       ├── NewTaskForm.tsx
│       └── SendNoticeForm.tsx
├── hooks/
│   └── useToast.ts       # Hook de toast notifications
├── lib/
│   ├── auth-context.tsx  # Contexto de autenticação
│   └── data.ts           # Dados mock (substituir por chamadas Supabase)
└── types/
    └── index.ts          # Interfaces TypeScript do projeto
```

## Como rodar

```bash
npm install
npm run dev
```

Acesse: http://localhost:3000

## Próximos passos

1. **Integrar Supabase**
   - Instalar: `npm install @supabase/supabase-js @supabase/ssr`
   - Criar `src/lib/supabase.ts` com o client
   - Substituir `auth-context.tsx` por Supabase Auth
   - Substituir dados em `data.ts` por queries reais

2. **Deploy no Vercel**
   - Conectar repositório GitHub ao Vercel
   - Adicionar variáveis de ambiente do Supabase
   - Deploy automático a cada push

3. **Adicionar Tailwind CSS** (opcional)
   - Substituir inline styles por classes Tailwind para melhor DX
