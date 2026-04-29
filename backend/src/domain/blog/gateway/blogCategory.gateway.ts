import { BlogCategory } from "../entity/BlogCategory.entity";

export interface BlogCategoryGateway {
    save(category: BlogCategory): Promise<void>;
    findAll(): Promise<BlogCategory[]>;
    findById(id: string): Promise<BlogCategory | null>;
    findBySlug(slug: string): Promise<BlogCategory | null>;
}
