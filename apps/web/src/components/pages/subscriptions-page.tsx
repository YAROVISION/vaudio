import { HelpDocsPage } from "@vidbee/ui/components/docs/help-docs-page";
import { useTheme } from "next-themes";

export const SubscriptionsPage = () => {
	const { resolvedTheme } = useTheme();

	return <HelpDocsPage theme={resolvedTheme} />;
};
