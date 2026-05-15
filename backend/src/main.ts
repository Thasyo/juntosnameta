import { CreateUserRoute } from "./infra/api/express/routes/user/CreateUser.express.route";
import { UserRepository } from "./infra/repositories/user/User.repository";
import { JwtTokenRepository } from "./infra/repositories/auth/JwtToken.repository";
import { prisma } from "./package/prisma/prisma";
import { CreateUserUseCase } from "./usecases/user/CreateUser.usecase";
import { ApiExpress } from "./infra/api/express/api.express";
import { UpdateUserUseCase } from "./usecases/user/UpdateUser.usecase";
import { UpdateUserRoute } from "./infra/api/express/routes/user/UpdateUser.express.route";
import { DeleteUserUseCase } from "./usecases/user/DeleteUser.usecase";
import { DeleteUserRoute } from "./infra/api/express/routes/user/DeleteUser.express.route";
import { FindUserByIdUseCase } from "./usecases/user/FindUserById.usecase";
import { FindUserByIdRoute } from "./infra/api/express/routes/user/FindUserById.express.route";
import { FindUserByEmailUseCase } from "./usecases/user/FindUserByEmail.usecase";
import { FindUserByEmailRoute } from "./infra/api/express/routes/user/FindUserByEmail.route";
import { CreateGoalUseCase } from "./usecases/goal/CreateGoal.usecase";
import { CreateGoalRoute } from "./infra/api/express/routes/goal/CreateGoal.express.route";
import { AddAmountToGoalUseCase } from "./usecases/goal/AddAmountToGoal.usecase";
import { AddAmountToGoalRoute } from "./infra/api/express/routes/goal/AddAmountToGoal.express.route";
import { GoalRepository } from "./infra/repositories/goal/Goal.repository";
import { GoalProgressRepository } from "./infra/repositories/goal/GoalProgress.repository";
import { GoalTransactionRepository } from "./infra/repositories/goal/GoalTransaction.repository";
import { FindGoalByIdUseCase } from "./usecases/goal/FindGoalById.usecase";
import { FindGoalByIdRoute } from "./infra/api/express/routes/goal/FindGoalById.express.route";
import { FindGoalsByUserIdUseCase } from "./usecases/goal/FindGoalsByUserId.usecase";
import { FindGoalsByUserIdRoute } from "./infra/api/express/routes/goal/FindGoalsByUserId.express.route";
import { UpdateGoalUseCase } from "./usecases/goal/UpdateGoal.usecase";
import { UpdateGoalRoute } from "./infra/api/express/routes/goal/UpdateGoal.express.route";
import { DeleteGoalUseCase } from "./usecases/goal/DeleteGoal.usecase";
import { DeleteGoalRoute } from "./infra/api/express/routes/goal/DeleteGoal.express.route";
import { WithdrawAmountFromGoalUseCase } from "./usecases/goal/WithdrawAmountFromGoal.usecase";
import { WithdrawAmountFromGoalRoute } from "./infra/api/express/routes/goal/WithdrawAmountFromGoal.express.route";
import { GetGoalAnalyticsUseCase } from "./usecases/goal/GetGoalAnalytics.usecase";
import { GetGoalAnalyticsRoute } from "./infra/api/express/routes/goal/GetGoalAnalytics.express.route";
import { LoginUseCase } from "./usecases/auth/Login.usecase";
import { LoginRoute } from "./infra/api/express/routes/auth/Login.express.route";
import { MeRoute } from "./infra/api/express/routes/auth/Me.express.route";
import { LogoutRoute } from "./infra/api/express/routes/auth/Logout.express.route";
import { ForgotPasswordUseCase } from "./usecases/auth/ForgotPassword.usecase";
import { ForgotPasswordRoute } from "./infra/api/express/routes/auth/ForgotPassword.route";
import { ResetPasswordUseCase } from "./usecases/auth/ResetPassword.usecase";
import { ResetPasswordRoute } from "./infra/api/express/routes/auth/ResetPassword.route";
import { NodemailerMailRepository } from "./infra/repositories/mail/NodeMailer.repository";
import { PasswordResetTokenRepository } from "./infra/repositories/auth/PasswordResetToken.repository";
import { PdfConfigurationRepository } from "./infra/repositories/pdfConfiguration/pdfConfiguration.repository";
import { OrderRepository } from "./infra/repositories/order/order.repository";
import { StripePaymentGateway } from "./infra/repositories/payment/stripe.payment.gateway";
import { PuppeteerPdfGenerator } from "./infra/repositories/pdfConfiguration/puppeteerPdfGenerator.repository";
import { CreatePdfOrderUseCase } from "./usecases/pdfConfiguration/createPdfOrder.usecase";
import { ConfirmPdfPaymentUseCase } from "./usecases/pdfConfiguration/confirmPdfPayment.usecase";
import { DownloadPdfUseCase } from "./usecases/pdfConfiguration/downloadPdf.usecase";
import { CreatePdfOrderRoute } from "./infra/api/express/routes/pdfConfiguration/createPdfOrder.express.route";
import { StripeWebhookRoute } from "./infra/api/express/routes/payment/stripeWebhook.express.route";
import { DownloadPdfRoute } from "./infra/api/express/routes/pdfConfiguration/downloadPdf.express.route";
import { PreviewPdfUseCase } from "./usecases/pdfConfiguration/previewPdf.usecase";
import { PreviewPdfRoute } from "./infra/api/express/routes/pdfConfiguration/previewPdf.express.route";

// Subscription
import { SubscriptionRepository } from "./infra/repositories/subscription/subscription.repository";
import { StripeSubscriptionGateway } from "./infra/repositories/payment/stripeSubscription.payment.gateway";
import { CreateSubscriptionCheckoutUseCase } from "./usecases/subscription/CreateSubscriptionCheckout.usecase";
import { ConfirmSubscriptionPaymentUseCase } from "./usecases/subscription/ConfirmSubscriptionPayment.usecase";
import { CancelSubscriptionUseCase } from "./usecases/subscription/CancelSubscription.usecase";
import { FindSubscriptionByUserIdUseCase } from "./usecases/subscription/FindSubscriptionByUserId.usecase";
import { CreateSubscriptionCheckoutRoute } from "./infra/api/express/routes/subscription/CreateSubscriptionCheckout.express.route";
import { FindSubscriptionByUserIdRoute } from "./infra/api/express/routes/subscription/FindSubscriptionByUserId.express.route";
import { CancelSubscriptionRoute } from "./infra/api/express/routes/subscription/CancelSubscription.express.route";

// Blog
import { BlogPostRepository } from "./infra/repositories/blog/blogPost.repository";
import { BlogCategoryRepository } from "./infra/repositories/blog/blogCategory.repository";
import { CreateBlogPostUseCase } from "./usecases/blog/CreateBlogPost.usecase";
import { UpdateBlogPostUseCase } from "./usecases/blog/UpdateBlogPost.usecase";
import { DeleteBlogPostUseCase } from "./usecases/blog/DeleteBlogPost.usecase";
import { PublishBlogPostUseCase } from "./usecases/blog/PublishBlogPost.usecase";
import { FindBlogPostsUseCase } from "./usecases/blog/FindBlogPosts.usecase";
import { FindBlogPostBySlugUseCase } from "./usecases/blog/FindBlogPostBySlug.usecase";
import { CreateBlogCategoryUseCase } from "./usecases/blog/CreateBlogCategory.usecase";
import { FindBlogCategoriesUseCase } from "./usecases/blog/FindBlogCategories.usecase";
import { FindBlogPostsRoute } from "./infra/api/express/routes/blog/FindBlogPosts.express.route";
import { FindBlogPostBySlugRoute } from "./infra/api/express/routes/blog/FindBlogPostBySlug.express.route";
import { FindBlogCategoriesRoute } from "./infra/api/express/routes/blog/FindBlogCategories.express.route";
import { AdminCreateBlogPostRoute } from "./infra/api/express/routes/admin/blog/AdminCreateBlogPost.express.route";
import { AdminFindBlogPostsRoute } from "./infra/api/express/routes/admin/blog/AdminFindBlogPosts.express.route";
import { AdminUpdateBlogPostRoute } from "./infra/api/express/routes/admin/blog/AdminUpdateBlogPost.express.route";
import { AdminDeleteBlogPostRoute } from "./infra/api/express/routes/admin/blog/AdminDeleteBlogPost.express.route";
import { AdminPublishBlogPostRoute } from "./infra/api/express/routes/admin/blog/AdminPublishBlogPost.express.route";
import { AdminCreateBlogCategoryRoute } from "./infra/api/express/routes/admin/blog/AdminCreateBlogCategory.express.route";

// Affiliate Store
import { AffiliateProductRepository } from "./infra/repositories/affiliateStore/affiliateProduct.repository";
import { AffiliateCategoryRepository } from "./infra/repositories/affiliateStore/affiliateCategory.repository";
import { CreateAffiliateProductUseCase } from "./usecases/affiliateStore/CreateAffiliateProduct.usecase";
import { UpdateAffiliateProductUseCase } from "./usecases/affiliateStore/UpdateAffiliateProduct.usecase";
import { DeleteAffiliateProductUseCase } from "./usecases/affiliateStore/DeleteAffiliateProduct.usecase";
import { FindAffiliateProductsUseCase } from "./usecases/affiliateStore/FindAffiliateProducts.usecase";
import { FindAffiliateProductByIdUseCase } from "./usecases/affiliateStore/FindAffiliateProductById.usecase";
import { CreateAffiliateCategoryUseCase } from "./usecases/affiliateStore/CreateAffiliateCategory.usecase";
import { FindAffiliateCategoriesUseCase } from "./usecases/affiliateStore/FindAffiliateCategories.usecase";
import { FindAffiliateProductsRoute } from "./infra/api/express/routes/affiliateStore/FindAffiliateProducts.express.route";
import { FindAffiliateProductByIdRoute } from "./infra/api/express/routes/affiliateStore/FindAffiliateProductById.express.route";
import { FindAffiliateCategoriesRoute } from "./infra/api/express/routes/affiliateStore/FindAffiliateCategories.express.route";
import { AdminCreateAffiliateProductRoute } from "./infra/api/express/routes/admin/store/AdminCreateAffiliateProduct.express.route";
import { AdminFindAffiliateProductsRoute } from "./infra/api/express/routes/admin/store/AdminFindAffiliateProducts.express.route";
import { AdminUpdateAffiliateProductRoute } from "./infra/api/express/routes/admin/store/AdminUpdateAffiliateProduct.express.route";
import { AdminDeleteAffiliateProductRoute } from "./infra/api/express/routes/admin/store/AdminDeleteAffiliateProduct.express.route";
import { AdminCreateAffiliateCategoryRoute } from "./infra/api/express/routes/admin/store/AdminCreateAffiliateCategory.express.route";

// Admin
import { FindAllUsersUseCase } from "./usecases/admin/FindAllUsers.usecase";
import { FindAllSubscriptionsUseCase } from "./usecases/admin/FindAllSubscriptions.usecase";
import { AdminFindAllUsersRoute } from "./infra/api/express/routes/admin/users/AdminFindAllUsers.express.route";
import { AdminFindAllSubscriptionsRoute } from "./infra/api/express/routes/admin/subscriptions/AdminFindAllSubscriptions.express.route";

// Premium middleware
import { createPremiumMiddleware } from "./infra/api/express/middlewares/premium.middleware";

const ENV = (process.env.NODE_ENV ?? "development") as "development" | "production";
const PORT = Number(process.env.PORT ?? 3000);

async function main()
{
    try {
        await prisma.$connect();

        // Core repositories
        const userRepository = UserRepository.create(prisma);
        const jwtTokenRepository = JwtTokenRepository.create();
        const passwordResetToken = PasswordResetTokenRepository.create(prisma);
        const mailRepository = NodemailerMailRepository.create();
        const goalRepository = GoalRepository.create(prisma);
        const goalProgressRepository = GoalProgressRepository.create(prisma);
        const goalTransactionRepository = GoalTransactionRepository.create(prisma);
        const pdfConfigRepository = PdfConfigurationRepository.create(prisma);
        const orderRepository = OrderRepository.create(prisma);
        const stripeGateway = StripePaymentGateway.create(process.env.STRIPE_SECRET_KEY as string);
        const pdfGenerator = new PuppeteerPdfGenerator();

        // New repositories
        const subscriptionRepository = SubscriptionRepository.create(prisma);
        const stripeSubscriptionGateway = StripeSubscriptionGateway.create(process.env.STRIPE_SECRET_KEY as string);
        const blogPostRepository = BlogPostRepository.create(prisma);
        const blogCategoryRepository = BlogCategoryRepository.create(prisma);
        const affiliateProductRepository = AffiliateProductRepository.create(prisma);
        const affiliateCategoryRepository = AffiliateCategoryRepository.create(prisma);

        // User use cases
        const createUserUseCase = CreateUserUseCase.create(userRepository);
        const updateUserUseCase = UpdateUserUseCase.create(userRepository);
        const deleteUserUseCase = DeleteUserUseCase.create(userRepository);
        const findUserByIdUseCase = FindUserByIdUseCase.create(userRepository);
        const findUserByEmailUseCase = FindUserByEmailUseCase.create(userRepository);

        // Auth use cases
        const loginUseCase = LoginUseCase.create(userRepository, jwtTokenRepository);
        const forgotPasswordUseCase = ForgotPasswordUseCase.create(userRepository, passwordResetToken, mailRepository);
        const resetPasswordUseCase = ResetPasswordUseCase.create(userRepository, passwordResetToken);

        // Goal use cases
        const createGoalUseCase = CreateGoalUseCase.create(goalRepository, goalProgressRepository);
        const addAmountToGoalUseCase = AddAmountToGoalUseCase.create(goalProgressRepository, goalTransactionRepository);
        const findGoalByIdUseCase = FindGoalByIdUseCase.create(goalRepository, goalProgressRepository);
        const findGoalsByUserIdUseCase = FindGoalsByUserIdUseCase.create(goalRepository, goalProgressRepository);
        const updateGoalUseCase = UpdateGoalUseCase.create(goalRepository);
        const deleteGoalUseCase = DeleteGoalUseCase.create(goalRepository);
        const withdrawAmountFromGoalUseCase = WithdrawAmountFromGoalUseCase.create(goalProgressRepository, goalTransactionRepository);
        const getGoalAnalyticsUseCase = GetGoalAnalyticsUseCase.create(goalRepository, goalProgressRepository, goalTransactionRepository);

        // PDF use cases
        const createPdfOrderUseCase = CreatePdfOrderUseCase.create(pdfConfigRepository, orderRepository, stripeGateway);
        const confirmPdfPaymentUseCase = ConfirmPdfPaymentUseCase.create(orderRepository);
        const downloadPdfUseCase = DownloadPdfUseCase.create(pdfConfigRepository, orderRepository, goalRepository, pdfGenerator);
        const previewPdfUseCase = PreviewPdfUseCase.create(goalRepository, pdfGenerator);

        // Subscription use cases
        const createSubscriptionCheckoutUseCase = CreateSubscriptionCheckoutUseCase.create(stripeSubscriptionGateway);
        const confirmSubscriptionPaymentUseCase = ConfirmSubscriptionPaymentUseCase.create(subscriptionRepository);
        const cancelSubscriptionUseCase = CancelSubscriptionUseCase.create(subscriptionRepository, stripeSubscriptionGateway);
        const findSubscriptionByUserIdUseCase = FindSubscriptionByUserIdUseCase.create(subscriptionRepository);

        // Blog use cases
        const createBlogPostUseCase = CreateBlogPostUseCase.create(blogPostRepository);
        const updateBlogPostUseCase = UpdateBlogPostUseCase.create(blogPostRepository);
        const deleteBlogPostUseCase = DeleteBlogPostUseCase.create(blogPostRepository);
        const publishBlogPostUseCase = PublishBlogPostUseCase.create(blogPostRepository);
        const findBlogPostsUseCase = FindBlogPostsUseCase.create(blogPostRepository);
        const findBlogPostBySlugUseCase = FindBlogPostBySlugUseCase.create(blogPostRepository);
        const createBlogCategoryUseCase = CreateBlogCategoryUseCase.create(blogCategoryRepository);
        const findBlogCategoriesUseCase = FindBlogCategoriesUseCase.create(blogCategoryRepository);

        // Affiliate store use cases
        const createAffiliateProductUseCase = CreateAffiliateProductUseCase.create(affiliateProductRepository);
        const updateAffiliateProductUseCase = UpdateAffiliateProductUseCase.create(affiliateProductRepository);
        const deleteAffiliateProductUseCase = DeleteAffiliateProductUseCase.create(affiliateProductRepository);
        const findAffiliateProductsUseCase = FindAffiliateProductsUseCase.create(affiliateProductRepository);
        const findAffiliateProductByIdUseCase = FindAffiliateProductByIdUseCase.create(affiliateProductRepository);
        const createAffiliateCategoryUseCase = CreateAffiliateCategoryUseCase.create(affiliateCategoryRepository);
        const findAffiliateCategoriesUseCase = FindAffiliateCategoriesUseCase.create(affiliateCategoryRepository);

        // Admin use cases
        const findAllUsersUseCase = FindAllUsersUseCase.create(userRepository);
        const findAllSubscriptionsUseCase = FindAllSubscriptionsUseCase.create(subscriptionRepository);

        const premiumMiddleware = createPremiumMiddleware(subscriptionRepository);

        const api = ApiExpress.create([
            // User routes
            CreateUserRoute.create(createUserUseCase),
            UpdateUserRoute.create(updateUserUseCase),
            DeleteUserRoute.create(deleteUserUseCase),
            FindUserByIdRoute.create(findUserByIdUseCase),
            FindUserByEmailRoute.create(findUserByEmailUseCase),
            // Auth routes
            LoginRoute.create(loginUseCase),
            MeRoute.create(findUserByIdUseCase),
            LogoutRoute.create(),
            ForgotPasswordRoute.create(forgotPasswordUseCase),
            ResetPasswordRoute.create(resetPasswordUseCase),
            // Goal routes
            CreateGoalRoute.create(createGoalUseCase),
            AddAmountToGoalRoute.create(addAmountToGoalUseCase),
            WithdrawAmountFromGoalRoute.create(withdrawAmountFromGoalUseCase),
            FindGoalsByUserIdRoute.create(findGoalsByUserIdUseCase),
            GetGoalAnalyticsRoute.create(getGoalAnalyticsUseCase),
            FindGoalByIdRoute.create(findGoalByIdUseCase),
            UpdateGoalRoute.create(updateGoalUseCase),
            DeleteGoalRoute.create(deleteGoalUseCase),
            // PDF routes
            CreatePdfOrderRoute.create(createPdfOrderUseCase),
            DownloadPdfRoute.create(downloadPdfUseCase),
            PreviewPdfRoute.create(previewPdfUseCase),
            // Webhook
            StripeWebhookRoute.create(confirmPdfPaymentUseCase, confirmSubscriptionPaymentUseCase, process.env.STRIPE_SECRET_KEY as string, process.env.STRIPE_WEBHOOK_SECRET as string),
            // Subscription routes
            CreateSubscriptionCheckoutRoute.create(createSubscriptionCheckoutUseCase),
            FindSubscriptionByUserIdRoute.create(findSubscriptionByUserIdUseCase),
            CancelSubscriptionRoute.create(cancelSubscriptionUseCase),
            // Public blog routes
            FindBlogPostsRoute.create(findBlogPostsUseCase),
            FindBlogPostBySlugRoute.create(findBlogPostBySlugUseCase),
            FindBlogCategoriesRoute.create(findBlogCategoriesUseCase),
            // Public store routes
            FindAffiliateProductsRoute.create(findAffiliateProductsUseCase),
            FindAffiliateProductByIdRoute.create(findAffiliateProductByIdUseCase),
            FindAffiliateCategoriesRoute.create(findAffiliateCategoriesUseCase),
            // Admin — blog
            AdminFindBlogPostsRoute.create(findBlogPostsUseCase),
            AdminCreateBlogPostRoute.create(createBlogPostUseCase),
            AdminUpdateBlogPostRoute.create(updateBlogPostUseCase),
            AdminDeleteBlogPostRoute.create(deleteBlogPostUseCase),
            AdminPublishBlogPostRoute.create(publishBlogPostUseCase),
            AdminCreateBlogCategoryRoute.create(createBlogCategoryUseCase),
            // Admin — store
            AdminFindAffiliateProductsRoute.create(findAffiliateProductsUseCase),
            AdminCreateAffiliateProductRoute.create(createAffiliateProductUseCase),
            AdminUpdateAffiliateProductRoute.create(updateAffiliateProductUseCase),
            AdminDeleteAffiliateProductRoute.create(deleteAffiliateProductUseCase),
            AdminCreateAffiliateCategoryRoute.create(createAffiliateCategoryUseCase),
            // Admin — users & subscriptions
            AdminFindAllUsersRoute.create(findAllUsersUseCase),
            AdminFindAllSubscriptionsRoute.create(findAllSubscriptionsUseCase),
        ], ENV, premiumMiddleware);

        api.start(PORT);

    } catch (error) {
        console.error("Falha ao iniciar a aplicação:", error);
        await prisma.$disconnect();
        process.exit(1);
    }
}

process.on("SIGINT", async () => {
    console.log("\nEncerrando servidor...");
    await prisma.$disconnect();
    process.exit(0);
});

process.on("SIGTERM", async () => {
    console.log("SIGTERM recebido. Encerrando servidor...");
    await prisma.$disconnect();
    process.exit(0);
});

main();
