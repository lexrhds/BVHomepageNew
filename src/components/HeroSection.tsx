interface HeroSectionProps {
  userName: string;
}

export default function HeroSection({ userName }: HeroSectionProps) {
  return (
    <div className="text-center pt-24 pb-8 px-4">
      <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
        Welcome back, {userName}
      </h2>
      <p className="text-lg md:text-xl text-gray-600">
        The Decision Governance Layer for MEP Equipment
      </p>
    </div>
  )
}

