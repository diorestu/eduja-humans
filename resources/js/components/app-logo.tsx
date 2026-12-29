export default function AppLogo() {
    return (
        <div className="flex h-8 items-center gap-2.5 overflow-hidden group-data-[collapsible=icon]:w-8 group-data-[collapsible=icon]:justify-center">
            <img
                src="/logo.png?v=2"
                className="size-8 shrink-0 rounded-lg object-cover"
                alt="Logo aplikasi Eduja"
                width={32}
                height={32}
            />
            <span className="truncate text-lg font-bold tracking-tight text-foreground group-data-[collapsible=icon]:hidden">
                Eduja
            </span>
        </div>
    );
}
