
import { ThemeToggle } from "@/components/layout/theme-toggle"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

const card = "p-6 rounded-xl bg-card border border-border shadow-elev-1 hover:shadow-elev-2 transition duration-base"
const heading = "text-2xl font-semibold mb-4 text-primary"
const list = "list-disc list-inside mt-3 space-y-2 text-muted-foreground ml-4"
const code = "text-sm bg-muted px-2 py-1 rounded"
const link = "text-primary hover:underline"

export default function PrivacyPage() {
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
                        Privacy Policy
                    </h1>
                    <p className="text-xl text-muted-foreground leading-relaxed">
                        Drawdown has no database and keeps no copy of your trading records. Your data lives in files in your own Google Drive or OneDrive. This page lists exactly what the app touches and every place your data goes.
                    </p>

                    <div className="prose dark:prose-invert max-w-none space-y-6">

                        <section className={card}>
                            <h2 className={heading}>1. Data Accessed</h2>
                            <p className="text-muted-foreground mb-4">
                                You sign in with Google or Microsoft. Depending on which you choose, Drawdown requests:
                            </p>
                            <ul className={`${list} mb-4`}>
                                <li><strong>Google:</strong> your basic profile (<code className={code}>openid</code>, <code className={code}>email</code>, <code className={code}>profile</code>) and the <code className={code}>https://www.googleapis.com/auth/drive.file</code> scope, which only lets Drawdown see files it created or that you explicitly opened with it. It cannot see the rest of your Drive.</li>
                                <li><strong>Microsoft:</strong> your basic profile (<code className={code}>openid</code>, <code className={code}>email</code>, <code className={code}>profile</code>, <code className={code}>User.Read</code>) and <code className={code}>offline_access</code> so you stay signed in, plus access to OneDrive to read and write the Drawdown files.</li>
                                <li><strong>Identity:</strong> your name, email address and profile picture, used to sign you in and show who is signed in.</li>
                            </ul>
                            <p className="text-muted-foreground mb-4">
                                <strong>Files Drawdown creates in your cloud storage:</strong>
                            </p>
                            <ul className={`${list} mb-4`}>
                                <li><code className={code}>drawdown-portfolio.json.gz</code>: your daily P&L entries, fund transactions (deposits and withdrawals), initial capital, and any notes you add to them.</li>
                                <li><code className={code}>drawdown-settings.json.gz</code>: your preferences (theme, currency, date and number format, default capital), and, if you use AI Insights, your chosen AI provider and model, your encrypted API key, and your saved insight cards.</li>
                            </ul>
                            <p className="text-muted-foreground">
                                We do not request your emails, contacts, calendar, location, or any other Google or Microsoft service.
                            </p>
                        </section>

                        <section className={card}>
                            <h2 className={heading}>2. Data Usage</h2>
                            <p className="text-muted-foreground mb-4">
                                We use this data only to run the features you see:
                            </p>
                            <ul className={list}>
                                <li><strong>Authentication:</strong> To verify your identity and keep you signed in.</li>
                                <li><strong>Portfolio Data Management:</strong> To read your portfolio file and show your performance, daily P&L, fund transactions, charts, calendars and KPIs.</li>
                                <li><strong>Data Updates:</strong> To write changes back to your files when you add, edit or delete records or change settings.</li>
                                <li><strong>AI Insights (optional, off by default):</strong> Only if you add your own AI provider API key and ask for an insight. See section 3.</li>
                            </ul>
                            <p className="text-muted-foreground mt-4">
                                <strong>What We Do NOT Do:</strong> We do not sell, rent or share your data for advertising or marketing, we do not build profiles of you, and we do not use your data to train machine learning models.
                            </p>
                        </section>

                        <section className={card}>
                            <h2 className={heading}>3. Where Your Data Goes</h2>
                            <p className="text-muted-foreground mb-4">
                                <strong>Your data is never sold or shared for profit.</strong> It does pass through, or get sent to, the following services so the app can work:
                            </p>
                            <ul className={`${list} mb-4`}>
                                <li><strong>Your cloud storage (Google Drive or OneDrive):</strong> where your files are kept.</li>
                                <li><strong>The Drawdown server:</strong> reads and writes to your cloud storage on your behalf. Your data passes through it in memory while a request is handled; it is not saved there.</li>
                                <li><strong>Hosting provider (Vercel):</strong> runs the Drawdown server. Like any host it processes requests and keeps short-lived technical logs. Our server logs record your email address and sign-in provider each time you sign in.</li>
                                <li><strong>Vercel Web Analytics:</strong> counts page views to tell us how the site is used. See section 6.</li>
                                <li><strong>AI provider you choose (only if you enable AI Insights):</strong> OpenAI, Anthropic or Google Gemini, using your own API key. Requests go straight from your browser to that provider.</li>
                            </ul>
                            <p className="text-muted-foreground mb-4">
                                <strong>What an AI request contains:</strong> the insight type, a date range, your currency, daily P&L amounts by date, and summary statistics such as drawdown, streak, profit factor and expectancy. For trade pattern analysis it also includes the notes you wrote on your entries, so leave personal details out of notes if you use this feature. Your name, email, account and record IDs are removed before anything is sent. The provider&apos;s own terms and privacy policy apply to what you send it, and any usage costs are billed to your account with them.
                            </p>
                            <div className="mt-4 p-4 bg-primary/10 border-l-4 border-primary/30 rounded">
                                <p className="text-sm text-primary">
                                    <strong>Complete Transparency:</strong> Drawdown is open-source, so you can audit the code to check every one of these data flows.
                                </p>
                            </div>
                        </section>

                        <section className={card}>
                            <h2 className={heading}>4. Data Storage & Protection</h2>
                            <ul className={`${list} mb-4`}>
                                <li><strong>Cloud Storage:</strong> Both files are saved as gzip-compressed JSON in the root folder of your Google Drive or OneDrive. You can download and inspect them at any time. Your provider encrypts them in transit and at rest.</li>
                                <li><strong>No Server Storage:</strong> We keep no central database, server-side copy or backup of your data.</li>
                                <li><strong>Browser Cache:</strong> To load quickly and sync changes in the background, the app keeps a copy of your portfolio and settings in your browser&apos;s IndexedDB storage, and your theme choice in local storage. This copy stays on your device until you clear this site&apos;s data in your browser.</li>
                                <li><strong>Sign-in Session:</strong> Your session, including the access and refresh tokens for your cloud storage, is kept in an encrypted, HTTP-only cookie.</li>
                                <li><strong>AI API Key:</strong> If you add one, it is encrypted in your browser (AES-GCM) before it is saved to your settings file and browser cache. The Drawdown server never receives it in plain text.</li>
                                <li><strong>Encryption in Transit:</strong> All traffic between your browser, the Drawdown server, your cloud storage and AI providers uses HTTPS.</li>
                            </ul>
                        </section>

                        <section className={card}>
                            <h2 className={heading}>5. Data Retention & Deletion</h2>
                            <p className="text-muted-foreground mb-4">
                                <strong>Data Retention Policy:</strong> Your files stay in your cloud storage for as long as you keep them there.
                            </p>
                            <ul className={`${list} mb-4`}>
                                <li><strong>Sign-in Session:</strong> Your session cookie lasts up to 30 days. Access tokens are refreshed automatically while it is valid. Signing out removes it.</li>
                                <li><strong>Browser Cache:</strong> Stays on your device until you clear this site&apos;s data in your browser settings.</li>
                                <li><strong>Server Logs:</strong> Kept only as long as our hosting provider retains them.</li>
                            </ul>
                            <p className="text-muted-foreground mb-4">
                                <strong>Data Deletion & User Rights:</strong> You are in control:
                            </p>
                            <ul className={`${list} mb-4`}>
                                <li><strong>Delete Your Data:</strong> Delete <code className={code}>drawdown-portfolio.json.gz</code> and <code className={code}>drawdown-settings.json.gz</code> from your Google Drive or OneDrive, then clear this site&apos;s data in your browser.</li>
                                <li><strong>Remove Your AI Key:</strong> Delete it from Settings at any time. You can also revoke it in your AI provider&apos;s dashboard.</li>
                                <li><strong>Revoke Access:</strong> Remove Drawdown from your <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer" className={link}>Google Account permissions</a> or your <a href="https://account.microsoft.com/privacy/app-access" target="_blank" rel="noopener noreferrer" className={link}>Microsoft account app access</a>. This stops the app from reaching your files.</li>
                                <li><strong>Request Data Deletion:</strong> We hold no copy of your records, so there is nothing to delete on our side beyond short-lived server logs. Email us if you have a question.</li>
                            </ul>
                            <div className="mt-4 p-4 bg-positive/10 border-l-4 border-positive/30 rounded">
                                <p className="text-sm text-positive">
                                    <strong>Your Control, Your Data:</strong> Your records live in your own cloud storage, and you can delete them or revoke access instantly without contacting us.
                                </p>
                            </div>
                        </section>

                        <section className={card}>
                            <h2 className={heading}>6. Cookies, Local Storage & Analytics</h2>
                            <ul className={`${list} mb-4`}>
                                <li><strong>Session Cookies:</strong> Encrypted, HTTP-only cookies keep you signed in and protect the sign-in flow. They are not used for tracking.</li>
                                <li><strong>Local Storage & IndexedDB:</strong> Used only for your theme and the offline cache described in section 4.</li>
                                <li><strong>Vercel Web Analytics:</strong> Records anonymous page views (the page visited, referrer, and broad details such as country, browser, operating system and device type). It does not use cookies and does not identify you across sites.</li>
                                <li><strong>No Advertising:</strong> We do not use advertising cookies, tracking pixels, or ad networks.</li>
                            </ul>
                        </section>

                        <section className={card}>
                            <h2 className={heading}>7. Compliance with Google API Services User Data Policy</h2>
                            <p className="text-muted-foreground">
                                Drawdown&apos;s use and transfer of information received from Google APIs adheres to the <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer" className={link}>Google API Services User Data Policy</a>, including the Limited Use requirements. Specifically:
                            </p>
                            <ul className={list}>
                                <li>We request only the minimum permissions needed to provide the service.</li>
                                <li>We use Google user data only to provide and improve the user-facing features described here.</li>
                                <li>We transfer Google user data to a third party only when you ask us to, such as sending a redacted snapshot to the AI provider you chose, and never for advertising.</li>
                                <li>We do not sell Google user data or use it to train AI or machine learning models.</li>
                                <li>No person at Drawdown reads your data, unless you ask us to for support, or it is required for security or by law.</li>
                            </ul>
                        </section>

                        <section className={card}>
                            <h2 className={heading}>8. Changes & Contact</h2>
                            <p className="text-muted-foreground">
                                If we change how the app handles your data, we will update this page and the date below. Questions or requests? Email <a href="mailto:support@astrx.dev" className={link}>support@astrx.dev</a>.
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
