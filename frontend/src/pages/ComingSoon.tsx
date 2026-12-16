import { Construction } from 'lucide-react';

export default function ComingSoon({
                                       title
                                   }: {
    title: string
}) {

    return (

        <div className="panel coming-soon">

            <Construction size={48} color="#6D28D9" />

            <h1>{title}</h1>

            <p>This module is currently under development.</p>

            <p>
                Backend functionality will be implemented
                in a future development phase.
            </p>

        </div>

    );
}