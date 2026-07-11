import { Link, usePage } from '@inertiajs/react';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

export default function AuthSplitLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    const { name } = usePage().props;

    return (
        <div className="relative grid h-dvh flex-col items-center justify-center px-8 sm:px-0 lg:max-w-none lg:grid-cols-2 lg:px-0">
            <div className="relative hidden h-full flex-col bg-zinc-900 p-10 text-white lg:flex dark:border-r">
                <div className="absolute inset-0">
                    <img 
                        src="/images/auth-bg.png" 
                        className="absolute inset-0 h-full w-full object-cover brightness-[0.75]" 
                        alt="Wedding Background" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/10" />
                </div>
                <div className="relative z-20 flex flex-col h-full justify-between">
                    <Link
                        href={home()}
                        className="flex items-center text-lg font-medium gap-2 self-start"
                    >
                        <img src="/images/titip-momen-logo.png" className="h-8 w-auto object-contain" alt={name} />
                    </Link>
                    <div className="space-y-4 max-w-lg mb-12">
                        <h2 className="text-3xl font-bold tracking-tight text-white leading-tight">
                            Abadikan Setiap Momen Berharga Pernikahanmu
                        </h2>
                        <p className="text-sm text-zinc-300 leading-relaxed">
                            Kami menghadirkan layanan Wedding Content Creator (WCC) Aesthetic, Undangan Digital Web Premium, serta Hang Tags Modern di Magetan & Jawa Timur.
                        </p>
                    </div>
                </div>
            </div>
            <div className="w-full lg:p-8">
                <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
                    <Link
                        href={home()}
                        className="relative z-20 flex items-center justify-center lg:hidden"
                    >
                        <img src="/images/titip-momen-logo.png" className="h-12 w-auto object-contain" alt={name} />
                    </Link>
                    <div className="flex flex-col items-start gap-2 text-left sm:items-center sm:text-center">
                        <h1 className="text-xl font-medium">{title}</h1>
                        <p className="text-sm text-balance text-muted-foreground">
                            {description}
                        </p>
                    </div>
                    {children}
                </div>
            </div>
        </div>
    );
}
