import { Github, Linkedin, type LucideProps } from "lucide-react";

export const GithubIcon = (props: LucideProps) => <Github {...props} />;
export const LinkedInIcon = (props: LucideProps) => <Linkedin {...props} />;

export const ArtStationIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M14.333 2H3.645L2 6.833h13.143l-1.48-4.833zM22 13.167L16.21 2h-1.042l-2.458 8h6.417l2.87-6.25L22 13.167zM15.478 11l-1.936-6.333L12.5 11h2.978zM12.926 12l-1.28-4.167L10.365 12H2l2.458 8h13.75l-2.458-8h-3.28z"/>
    </svg>
);

export const UnrealEngineIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12 0a12 12 0 1012 12A12.013 12.013 0 0012 0zm5.138 15.688c-.388.213-1.013.4-1.638.4a3.013 3.013 0 01-2.925-2.2v4.8a.4.4 0 01-.4.4h-1.2a.4.4 0 01-.4-.4v-8.775c0-1.025.963-1.85 2.15-1.85 1.188 0 2.15.825 2.15 1.85a1.71 1.71 0 01-.888 1.488.4.4 0 01-.212.575.4.4 0 01.1.725c.313.275 1.125.863 1.125 1.725a2.53 2.53 0 01-1.025 2.063zm-9.088-6.9a.4.4 0 01.4-.4h1.2a.4.4 0 01.4.4V16.1a.4.4 0 01-.4.4H8.45a.4.4 0 01-.4-.4z"/>
    </svg>
);