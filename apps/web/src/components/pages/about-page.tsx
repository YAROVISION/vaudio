import { Badge } from "@vidbee/ui/components/ui/badge";
import { Button } from "@vidbee/ui/components/ui/button";
import { Card, CardContent } from "@vidbee/ui/components/ui/card";
import { DownloadEngineRow } from "@vidbee/ui/components/ui/download-engine-row";
import { FeedbackLinkButtons } from "@vidbee/ui/components/ui/feedback-link-buttons";
import { ItemSeparator } from "@vidbee/ui/components/ui/item";
import { Building2, MessageSquare, RefreshCw, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { orpcClient } from "../../lib/orpc-client";
import { AppShell } from "../layout/app-shell";

const COMPANY_NAME = "YAROVISION LLC";
const APP_VERSION = __APP_VERSION__;

type EngineStatus = {
	error: string | null;
	ffmpegVersion: string | null;
	latestYtDlpVersion: string | null;
	nodeVersion: string;
	state: string;
	ytDlpPath: string | null;
	ytDlpVersion: string | null;
};

export const AboutPage = () => {
	const { t } = useTranslation();
	const [appVersion, setAppVersion] = useState(APP_VERSION);
	const [osVersion, setOsVersion] = useState("-");
	const [serverDownloadDir, setServerDownloadDir] = useState("");
	const [serverDataDir, setServerDataDir] = useState("");
	const [serverDbPath, setServerDbPath] = useState("");
	const [engineStatus, setEngineStatus] = useState<EngineStatus | null>(null);
	const [engineBusy, setEngineBusy] = useState(false);

	useEffect(() => {
		const loadStatus = async () => {
			try {
				const status = await orpcClient.status();
				setAppVersion(status.version || APP_VERSION);
				setOsVersion(window.navigator.userAgent || "-");
				setServerDownloadDir(status.downloadDir ?? "");
				setServerDataDir(status.dataDir ?? "");
				setServerDbPath(status.dbPath ?? "");
			} catch {
				setOsVersion("-");
			}
			try {
				setEngineStatus(await orpcClient.engines.status());
			} catch {
				setEngineStatus(null);
			}
		};

		void loadStatus();
	}, []);

	const handleUpdateEngine = async () => {
		setEngineBusy(true);
		try {
			const next = await orpcClient.engines.update();
			setEngineStatus(next);
			if (next.state === "up-to-date" && next.ytDlpVersion) {
				toast.success(
					t("about.downloadEngine.updated", { version: next.ytDlpVersion }),
				);
				return;
			}
			if (next.error) {
				toast.error(
					t("about.downloadEngine.updateFailed", { error: next.error }),
				);
			}
		} catch (error) {
			toast.error(
				t("about.downloadEngine.updateFailed", {
					error: error instanceof Error ? error.message : "Unknown error",
				}),
			);
		} finally {
			setEngineBusy(false);
		}
	};

	return (
		<AppShell page="about">
			<div className="h-full bg-background">
				<div className="container mx-auto max-w-5xl space-y-6 p-6">
					<Card>
						<CardContent className="p-0">
							<div className="space-y-4 px-6 pt-6 pb-4">
								<div className="flex items-center gap-4">
									<img
										alt="YAROVISION Vaudio"
										className="h-18 w-18 rounded-2xl"
										src="/app-icon.png"
									/>
									<div className="flex-1 space-y-2">
										<div className="flex flex-wrap items-center gap-3">
											<h2 className="font-semibold text-2xl leading-tight">
												YAROVISION Vaudio
											</h2>
											<Badge variant="secondary">
												{t("about.versionLabel", {
													version: appVersion || "-",
												})}
											</Badge>
											<Badge variant="outline">{COMPANY_NAME}</Badge>
										</div>
										<p className="text-muted-foreground text-sm">
											{t("about.description")}
										</p>
									</div>
								</div>
							</div>
							<ItemSeparator />
							<div className="flex items-center justify-between gap-4 px-6 py-3">
								<div className="min-w-0 space-y-1">
									<p className="font-medium leading-none">{COMPANY_NAME}</p>
									<p className="text-muted-foreground text-sm">
										© {new Date().getFullYear()} {COMPANY_NAME}. YAROVISION
										Vaudio Web.
									</p>
								</div>
								<div className="flex h-9 w-9 items-center justify-center rounded-full bg-muted/60">
									<Building2 className="h-4 w-4 text-muted-foreground" />
								</div>
							</div>
							<ItemSeparator />
							{engineStatus ? (
								<DownloadEngineRow
									actions={
										engineStatus.state === "update-available" || engineBusy ? (
											<Button
												className="gap-2"
												disabled={engineBusy}
												onClick={() => void handleUpdateEngine()}
												size="sm"
											>
												<RefreshCw className="h-3.5 w-3.5" />
												{t("about.downloadEngine.update")}
											</Button>
										) : null
									}
									status={engineStatus}
									versionsKey="about.downloadEngine.webVersions"
								/>
							) : null}
							{(serverDownloadDir || serverDataDir || serverDbPath) && (
								<>
									<ItemSeparator />
									<div className="space-y-1 px-6 py-3">
										<p className="font-medium leading-none">
											{t("web.storageTitle")}
										</p>
										{serverDownloadDir ? (
											<p className="text-muted-foreground text-sm">
												{t("web.storageDownloadDir")}: {serverDownloadDir}
											</p>
										) : null}
										{serverDataDir ? (
											<p className="text-muted-foreground text-sm">
												{t("web.storageDataDir")}: {serverDataDir}
											</p>
										) : null}
										{serverDbPath ? (
											<p className="text-muted-foreground text-sm">
												{t("web.storageDbFile")}: {serverDbPath}
											</p>
										) : null}
									</div>
								</>
							)}
						</CardContent>
					</Card>

					<Card>
						<CardContent className="p-0">
							<div className="flex flex-col divide-y">
								<div className="flex items-center justify-between gap-4 px-6 py-4">
									<div className="flex items-center gap-4">
										<div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted/60">
											<MessageSquare className="h-5 w-5 text-muted-foreground" />
										</div>
										<div className="space-y-1">
											<p className="font-medium leading-none">
												{t("about.resources.feedback")}
											</p>
											<p className="text-muted-foreground text-sm">
												{t("about.resources.feedbackDescription")}
											</p>
										</div>
									</div>
									<div className="flex flex-wrap gap-2">
										<FeedbackLinkButtons
											appInfo={{ appVersion, osVersion }}
											buttonClassName="gap-2"
											iconClassName="h-4 w-4"
											useSimpleGithubUrl={true}
										/>
									</div>
								</div>
								<div className="flex items-center justify-between gap-4 px-6 py-4">
									<div className="flex items-center gap-4">
										<div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted/60">
											<ShieldCheck className="h-5 w-5 text-muted-foreground" />
										</div>
										<div className="space-y-1">
											<p className="font-medium leading-none">{COMPANY_NAME}</p>
											<p className="text-muted-foreground text-sm">
												YAROVISION Vaudio{" "}
												{t("about.versionLabel", {
													version: appVersion || "-",
												})}
											</p>
										</div>
									</div>
									<Badge variant="secondary">{COMPANY_NAME}</Badge>
								</div>
							</div>
						</CardContent>
					</Card>
				</div>
			</div>
		</AppShell>
	);
};
