import { Link } from 'react-router-dom'

export default function FeatureTile({ to, icon, title, description, theme, badge }) {
  return (
    <Link
      to={to}
      className={`group relative flex flex-col rounded-2xl border bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${theme.border}`}
    >
      {badge && (
        <span className="absolute right-3 top-3 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-slate-500">
          {badge}
        </span>
      )}
      <div
        className={`mb-3 grid h-12 w-12 place-items-center rounded-xl text-2xl ${theme.bgSoft}`}
        aria-hidden="true"
      >
        {icon}
      </div>
      <h3 className="font-display text-lg font-bold text-slate-900">{title}</h3>
      <p className="mt-1 text-sm text-slate-500">{description}</p>
      <span className={`mt-3 text-sm font-semibold ${theme.text} group-hover:underline`}>
        Open →
      </span>
    </Link>
  )
}
