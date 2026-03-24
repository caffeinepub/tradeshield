import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface BlogPost {
    id: bigint;
    title: string;
    content: string;
    slug: string;
    publishedAt: Time;
    author: string;
    summary: string;
    category: BlogCategory;
}
export interface TransactionInquiry {
    id: bigint;
    status: TransactionStatus;
    buyerEmail: string;
    supplierName: string;
    createdAt: Time;
    createdBy: Principal;
    supplierEmail: string;
    description: string;
    updatedAt: Time;
    currency: string;
    buyerName: string;
    amount: bigint;
}
export type Time = bigint;
export interface ContactSubmission {
    id: bigint;
    name: string;
    submittedAt: Time;
    email: string;
    message: string;
    phone: string;
}
export interface UserProfile {
    email: string;
    companyName: string;
    phone: string;
}
export interface Testimonial {
    id: bigint;
    name: string;
    role: string;
    company: string;
    message: string;
    rating: bigint;
}
export enum BlogCategory {
    tips = "tips",
    b2bPayments = "b2bPayments",
    industryNews = "industryNews",
    tradeFinance = "tradeFinance"
}
export enum TransactionStatus {
    canceled = "canceled",
    pending = "pending",
    completed = "completed",
    approved = "approved",
    inReview = "inReview",
    declined = "declined"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addBlogPost(title: string, slug: string, content: string, category: BlogCategory, author: string, summary: string): Promise<void>;
    addTestimonial(name: string, company: string, role: string, message: string, rating: bigint): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createTransactionInquiry(buyerName: string, buyerEmail: string, supplierName: string, supplierEmail: string, amount: bigint, currency: string, description: string): Promise<bigint>;
    deleteBlogPost(id: bigint): Promise<void>;
    deleteContactSubmission(id: bigint): Promise<void>;
    getAllBlogPosts(): Promise<Array<BlogPost>>;
    getAllContactSubmissions(): Promise<Array<ContactSubmission>>;
    getAllTestimonials(): Promise<Array<Testimonial>>;
    getAllTransactionInquiries(): Promise<Array<TransactionInquiry>>;
    getAllUserProfiles(): Promise<Array<UserProfile>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    submitContactForm(name: string, email: string, phone: string, message: string): Promise<void>;
    updateBlogPost(id: bigint, post: BlogPost): Promise<void>;
    updateTransactionStatus(inquiryId: bigint, newStatus: TransactionStatus): Promise<void>;
}
