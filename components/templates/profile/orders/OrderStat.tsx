import React from 'react';

const OrderStat = ({
  icon: Icon,
  title,
  value,
}: {
  icon: any;
  title: string;
  value: string | number;
}) => {
   return (
     <div className="rounded-2xl border border-primary/25 bg-bg-card p-4 shadow-none transition hover:border-primary">
       <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-bg-surface text-primary">
         <Icon size={19} />
       </div>

       <p className="text-xs text-text-muted">{title}</p>

       <p className="mt-1 text-xl font-bold text-text-primary">{value}</p>
     </div>
   );
};

export default OrderStat;
