import companiesData from '@/data/companies.json';
import { Company } from '@/app/types';

const companies = companiesData as Company[];

export function getAllCompanies(): Company[] {
    return companies;
}

export function getCompanyById(id: string): Company | undefined {
    return companies.find((c) => c.id === id);
}

export function searchCompanies(
    query: string,
    industries: string[],
    stages: string[],
    minEmployees: number,
    maxEmployees: number,
    location: string
): Company[] {
    return companies.filter((c) => {
        const q = query.toLowerCase();
        const matchesQuery =
            !query ||
            c.name.toLowerCase().includes(q) ||
            c.shortDesc.toLowerCase().includes(q) ||
            c.industry.some((i) => i.toLowerCase().includes(q)) ||
            c.domain.toLowerCase().includes(q);

        const matchesIndustry =
            industries.length === 0 ||
            c.industry.some((i) => industries.includes(i));

        const matchesStage =
            stages.length === 0 || stages.includes(c.fundingStage);

        const matchesEmployees =
            c.employees >= minEmployees && c.employees <= maxEmployees;

        const matchesLocation =
            !location ||
            c.location.toLowerCase().includes(location.toLowerCase());

        return (
            matchesQuery &&
            matchesIndustry &&
            matchesStage &&
            matchesEmployees &&
            matchesLocation
        );
    });
}

export function getSimilarCompanies(ids: string[]): Company[] {
    return ids.map((id) => getCompanyById(id)).filter(Boolean) as Company[];
}
