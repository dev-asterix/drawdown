
import { ThemeToggle } from "@/components/layout/theme-toggle"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

const card = "p-6 rounded-xl bg-card border border-border shadow-elev-1 hover:shadow-elev-2 transition duration-base"
const heading = "text-2xl font-semibold mb-4 text-primary"
const list = "list-disc list-inside space-y-2 text-muted-foreground ml-4"
const code = "text-sm bg-muted px-2 py-1 rounded"
const link = "text-primary hover:underline"

export default function TermsPage() {
    return (
        <div className="min-h-screen app-backdrop text-foreground">
            <div className="container max-w-3xl mx-auto px-6 py-12">

                {/* Header */}
                <div className="flex justify-between items-center mb-12 animate-in fade-in slide-in-from-top-4 duration-base">
                    <Link href="/">
                        <Button variant="ghost" className="gap-2 pl-0 hover:bg-transparent hover:text-primary transition-colors duration-base">
                            <ArrowLeft className="w-4 h-4" />
                            Back to Login
                        </Button>
                    </Link>
                    <ThemeToggle />
                </div>

                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-base">
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
                        Terms & Conditions
                    </h1>
                    <p className="text-xl text-muted-foreground leading-relaxed">
                        TL;DR: This is a hobby project. We don&apos;t keep your data, it lives in your own cloud storage, and nothing here is financial advice. Use it to track your trading, audit the code if you want, and have fun.
                    </p>

                    <div className="prose dark:prose-invert max-w-none space-y-6">

                        <section className={card}>
                            <h2 className={heading}>1. Just a Hobby, Not a Business</h2>
                            <p className="text-muted-foreground">
                                Drawdown is a non-profit, open-source hobby project. It was built for personal use and shared with the community in the hope that it will be useful. There is no corporate infrastructure, no dedicated support team, and no hidden agenda. By signing in, you agree to these terms.
                            </p>
                        </section>

                        <section className={card}>
                            <h2 className={heading}>2. You Own Your Data</h2>
                            <p className="text-muted-foreground">
                                We do not have a database. All your data lives in your own connected <strong>Google Drive</strong> or <strong>OneDrive</strong>.
                            </p>
                            <div className="mt-4 space-y-3">
                                <h3 className="text-lg font-semibold text-foreground">How It Works:</h3>
                                <ul className={list}>
                                    <li><strong>Storage Location:</strong> Two compressed files, <code className={code}>drawdown-portfolio.json.gz</code> and <code className={code}>drawdown-settings.json.gz</code>, are created in the root folder of your cloud storage.</li>
                                    <li><strong>What&apos;s Inside:</strong> Your daily P&L entries, fund transactions (deposits/withdrawals), initial capital, any notes you add, and your app settings.</li>
                                    <li><strong>Read/Write:</strong> The app reads these files to show your dashboard and writes to them when you make changes. A copy is also cached in your browser so the app loads quickly.</li>
                                    <li><strong>Permissions:</strong> On Google Drive, we only request access to files this app creates, not your entire Drive.</li>
                                    <li><strong>Your Control:</strong> You can download, back up, edit or delete these files at any time from your cloud storage.</li>
                                </ul>
                                <p className="text-muted-foreground">
                                    The <Link href="/privacy" className={link}>Privacy Policy</Link> explains in detail what the app accesses and where your data goes.
                                </p>
                                <div className="p-4 bg-positive/10 border-l-4 border-positive/30 rounded mt-4">
                                    <p className="text-sm text-positive">
                                        <strong>Zero Database Costs:</strong> By using your existing cloud storage, you don&apos;t pay us anything, and your data stays under your direct control with the backups Google or Microsoft already provide.
                                    </p>
                                </div>
                            </div>
                        </section>

                        <section className={card}>
                            <h2 className={heading}>3. Not Financial Advice</h2>
                            <p className="text-muted-foreground">
                                Drawdown is a record-keeping and analytics tool. The numbers, charts, signals, stop-loss simulations and AI insights it shows are calculated from the data you enter and are for information only. They are not investment, trading, tax or financial advice. Check your figures against your broker&apos;s statements, and make your own decisions or consult a qualified professional.
                            </p>
                        </section>

                        <section className={card}>
                            <h2 className={heading}>4. AI Insights (Optional)</h2>
                            <ul className={list}>
                                <li><strong>Bring Your Own Key:</strong> AI Insights only work if you add your own API key from OpenAI, Anthropic or Google Gemini. We do not supply or pay for AI access.</li>
                                <li><strong>Their Terms Apply:</strong> When you generate an insight, a redacted snapshot of your trading data is sent from your browser to the provider you chose. Your use of that provider is governed by its own terms, privacy policy and pricing, and any charges go to your account with them.</li>
                                <li><strong>AI Can Be Wrong:</strong> AI-generated text can be inaccurate or incomplete. Treat it as a prompt for your own thinking, not as advice.</li>
                            </ul>
                        </section>

                        <section className={card}>
                            <h2 className={heading}>5. No Liability (Seriously)</h2>
                            <p className="text-muted-foreground">
                                Since we don&apos;t store your data, we can&apos;t lose it. However, we are also not responsible if:
                            </p>
                            <ul className={`${list} mt-2`}>
                                <li>Google, Microsoft, our hosting provider or your AI provider has an outage.</li>
                                <li>You accidentally delete or overwrite your own data file.</li>
                                <li>The application has a bug or shows an incorrect calculation (it happens!).</li>
                                <li>You make a trading or financial decision based on anything the app shows.</li>
                            </ul>
                            <p className="text-muted-foreground mt-2 font-medium">
                                The software is provided &quot;AS IS&quot;, without warranty of any kind. You use it entirely at your own risk. Keep your own backups of anything important.
                            </p>
                        </section>

                        <section className={card}>
                            <h2 className={heading}>6. Open Source & Audit</h2>
                            <p className="text-muted-foreground">
                                Don&apos;t trust us? You don&apos;t have to. The entire source code for this project is available on GitHub under the GNU General Public License v3. You are free (and encouraged!) to audit the code, run it locally, or fork it to build your own version, as long as you follow that license.
                            </p>
                        </section>

                        <section className={card}>
                            <h2 className={heading}>7. Fair Use</h2>
                            <p className="text-muted-foreground">
                                Please don&apos;t try to break, overload or misuse the hosted service, or use it to access anyone else&apos;s data. We may block access that harms the service or other users, and we may change or shut down the hosted version at any time. Your files stay in your cloud storage either way.
                            </p>
                        </section>

                        <section className={card}>
                            <h2 className={heading}>8. Changes & Contact</h2>
                            <p className="text-muted-foreground">
                                We may update these terms as the app changes, and the date below will show when. Continuing to use Drawdown after an update means you accept the new terms. Questions? Email <a href="mailto:support@astrx.dev" className={link}>support@astrx.dev</a>.
                            </p>
                        </section>

                    </div>

                    <div className="pt-8 text-center text-sm text-muted-foreground">
                        Last updated: December 2026
                    </div>
                </div>
            </div>
        </div>
    )
}
