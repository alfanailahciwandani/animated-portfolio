import { services } from '../content'
import { Icon, type IconName } from './Icon'
import { Section } from './Section'

const cards: { icon: IconName; extras: IconName[]; className: string; chip: string }[] = [
  { icon: 'browser', extras: ['search', 'chat', 'cart'], className: 'bg-ink text-paper md:row-span-2', chip: 'bg-paper/10' },
  { icon: 'phone', extras: ['calendar', 'chat', 'search'], className: 'bg-white', chip: 'bg-paper' },
  { icon: 'chart', extras: ['code', 'cart', 'calendar'], className: 'bg-lime', chip: 'bg-white/60' },
]

export function Services() {
  return (
    <Section id="layanan" title="Layanan">
      <ul className="grid gap-4 md:grid-cols-[5fr_6fr]">
        {services.map((service, i) => {
          const card = cards[i % cards.length]
          return (
            <li key={service.title} className={`flex flex-col justify-between gap-10 rounded-[2rem] p-8 ${card.className}`}>
              <Icon name={card.icon} className="size-10" />
              <div>
                <h3 className="text-3xl font-bold">{service.title}</h3>
                <p className="mt-2 max-w-sm opacity-85">{service.text}</p>
                <div className="mt-6 flex gap-2">
                  {card.extras.map((extra) => (
                    <span key={extra} className={`grid size-11 place-items-center rounded-xl ${card.chip}`}>
                      <Icon name={extra} />
                    </span>
                  ))}
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
