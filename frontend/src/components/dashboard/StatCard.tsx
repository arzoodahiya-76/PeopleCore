import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
    title: string;
    value: string | number;
    icon: LucideIcon;
    description: string;
}

export default function StatCard({
                                     title,
                                     value,
                                     icon: Icon,
                                     description
                                 }: StatCardProps) {

    return (

        <div className="stat-card">

            <div className="stat-top">

                <span>{title}</span>

                <div className="stat-icon">
                    <Icon size={21} />
                </div>

            </div>

            <h2>{value}</h2>

            <p>{description}</p>

        </div>

    );
}