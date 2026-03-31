import { auth } from "../../../auth";
import { redirect } from "next/navigation";
import { getBbbMemberId, fetchMemberLicenses, BbbLicense } from "../../../lib/bbb";

export default async function ProfilePage() {
  const session = await auth();

  if (!session) redirect('/login');

  const user = session.user!;
  const discordId: string | undefined = (user as any).discordId;

  // Fetch BBB licenses if we have a Discord ID
  let licenses: BbbLicense[] = [];
  if (discordId) {
    const memberId = await getBbbMemberId(discordId);
    if (memberId) {
      licenses = await fetchMemberLicenses(memberId);
    }
  }

  return (
    <div className="animate-fade-in-up mt-8 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-white mb-8">Your Profile</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* User Card */}
        <div className="glass-panel p-8 rounded-3xl col-span-1 flex flex-col items-center text-center">
          <div className="w-24 h-24 rounded-full bg-brand-purple-dark border-4 border-brand-purple/30 mb-4 flex items-center justify-center overflow-hidden shadow-[0_0_30px_rgba(78,57,169,0.4)]">
            {user.image ? (
              <img src={user.image} alt={user.name || "User"} className="w-full h-full object-cover" />
            ) : (
              <span className="text-3xl">👤</span>
            )}
          </div>
          <h2 className="text-xl font-bold text-white">{user.name}</h2>
          <p className="text-sm text-gray-400 mb-6">{user.email}</p>

          <div className="w-full h-[1px] bg-white/10 my-6"></div>

          <form action={async () => {
            'use server';
            const { signOut } = await import('../../../auth');
            await signOut({ redirectTo: '/' });
          }}>
            <button
              type="submit"
              className="w-full py-2.5 px-4 bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white rounded-xl text-sm font-medium transition-colors"
            >
              Sign Out
            </button>
          </form>
        </div>

        {/* Dashboard Content */}
        <div className="col-span-1 lg:col-span-2 space-y-6">

          {/* Licenses */}
          <div className="glass-panel p-8 rounded-3xl">
            <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
              <span className="text-brand-purple-light">📦</span> Your Licenses
            </h3>

            {licenses.length === 0 ? (
              <div className="p-8 text-center border-2 border-dashed border-white/10 rounded-2xl bg-white/5">
                <p className="text-gray-400">You haven&apos;t purchased any plugins yet.</p>
                <a href="/store" className="inline-block mt-4 text-brand-purple-light hover:text-brand-purple cursor-pointer underline underline-offset-4">
                  Browse the store
                </a>
              </div>
            ) : (
              <div className="space-y-3">
                {licenses.map((lic) => (
                  <div
                    key={lic.resource_id}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-[#4e39a9]/50 transition-colors"
                  >
                    {lic.cover_image_url && (
                      <img
                        src={lic.cover_image_url}
                        alt={lic.title}
                        className="w-12 h-12 rounded-xl object-cover flex-shrink-0"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-semibold truncate">{lic.title}</p>
                      <p className="text-xs text-gray-400 truncate">{lic.tag_line}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                        lic.status === 'active'
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-gray-500/20 text-gray-400'
                      }`}>
                        {lic.status ?? 'active'}
                      </span>
                      {lic.purchase_date && (
                        <span className="text-xs text-gray-500">
                          {new Date(lic.purchase_date * 1000).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Account Settings */}
          <div className="glass-panel p-8 rounded-3xl">
            <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
              <span className="text-brand-purple-light">⚙️</span> Account Settings
            </h3>
            <p className="text-sm text-gray-500">Connected via Discord — {user.email}</p>
          </div>

        </div>
      </div>
    </div>
  );
}
