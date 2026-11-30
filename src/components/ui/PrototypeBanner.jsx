/** Always-visible notice that the site is a prototype with illustrative data. */
export default function PrototypeBanner() {
  return (
    <div
      role="note"
      className="fixed inset-x-0 bottom-0 z-[100] bg-amber-100 px-3 py-2 text-center text-xs font-semibold leading-snug text-amber-900 shadow-[0_-2px_8px_rgba(0,0,0,0.15)] sm:text-sm"
    >
      <span dir="rtl" lang="ar">نموذج تجريبي: البيانات والأرقام توضيحية وليست قياسات حقيقية</span>
      <span aria-hidden="true"> · </span>
      <span dir="ltr" lang="en">Prototype with illustrative data: figures are examples, not real measurements</span>
    </div>
  );
}
