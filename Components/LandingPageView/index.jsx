import WorkshopLanding from '@/Components/WorkshopLanding';
import { buildLandingSchema, preparePublicContent } from '@/utils/landingPageContent';
import { buildFaqPageSchema } from '@/utils/faq';
import { jsonLd } from '@/utils/siteUrl';

export default function LandingPageView({ page }) {
    if (page?.template !== 'workshop') return null;
    const content = preparePublicContent(page);
    const faqSchema = buildFaqPageSchema(content.faq?.items);
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: jsonLd(buildLandingSchema(page)) }}
            />
            {faqSchema ? (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }}
                />
            ) : null}
            <WorkshopLanding content={content} />
        </>
    );
}
