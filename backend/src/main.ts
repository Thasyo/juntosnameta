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

const ENV = (process.env.NODE_ENV ?? "development") as "development" | "production";
const PORT = Number(process.env.PORT ?? 3000);

async function main()
{
    try {
        await prisma.$connect();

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

        const createUserUseCase = CreateUserUseCase.create(userRepository);
        const createUserRoute = CreateUserRoute.create(createUserUseCase);
        const updateUserUseCase = UpdateUserUseCase.create(userRepository);
        const updateUserRoute = UpdateUserRoute.create(updateUserUseCase);
        const deleteUserUseCase = DeleteUserUseCase.create(userRepository);
        const deleteUserRoute = DeleteUserRoute.create(deleteUserUseCase);
        const findUserByIdUseCase = FindUserByIdUseCase.create(userRepository);
        const findUserByIdRoute = FindUserByIdRoute.create(findUserByIdUseCase);
        const findUserByEmailUseCase = FindUserByEmailUseCase.create(userRepository);
        const findUserByEmailRoute = FindUserByEmailRoute.create(findUserByEmailUseCase);
        const createGoalUseCase = CreateGoalUseCase.create(goalRepository, goalProgressRepository);
        const createGoalRoute = CreateGoalRoute.create(createGoalUseCase);
        const addAmountToGoalUseCase = AddAmountToGoalUseCase.create(goalProgressRepository, goalTransactionRepository);
        const addAmountToGoalRoute = AddAmountToGoalRoute.create(addAmountToGoalUseCase);
        const findGoalByIdUseCase = FindGoalByIdUseCase.create(goalRepository, goalProgressRepository);
        const findGoalByIdRoute = FindGoalByIdRoute.create(findGoalByIdUseCase);
        const findGoalsByUserIdUseCase = FindGoalsByUserIdUseCase.create(goalRepository, goalProgressRepository);
        const findGoalsByUserIdRoute = FindGoalsByUserIdRoute.create(findGoalsByUserIdUseCase);
        const updateGoalUseCase = UpdateGoalUseCase.create(goalRepository);
        const updateGoalRoute = UpdateGoalRoute.create(updateGoalUseCase);
        const deleteGoalUseCase = DeleteGoalUseCase.create(goalRepository);
        const deleteGoalRoute = DeleteGoalRoute.create(deleteGoalUseCase);
        const withdrawAmountFromGoalUseCase = WithdrawAmountFromGoalUseCase.create(goalProgressRepository, goalTransactionRepository);
        const withdrawAmountFromGoalRoute = WithdrawAmountFromGoalRoute.create(withdrawAmountFromGoalUseCase);
        const loginUseCase = LoginUseCase.create(userRepository, jwtTokenRepository);
        const loginRoute = LoginRoute.create(loginUseCase);
        const meRoute = MeRoute.create(findUserByIdUseCase);
        const logoutRoute = LogoutRoute.create();
        const forgotPasswordUseCase = ForgotPasswordUseCase.create(userRepository, passwordResetToken, mailRepository);
        const forgotPasswordRoute = ForgotPasswordRoute.create(forgotPasswordUseCase);
        const resetPasswordUseCase = ResetPasswordUseCase.create(userRepository, passwordResetToken);
        const resetPasswordRoute = ResetPasswordRoute.create(resetPasswordUseCase);
        const createPdfOrderUseCase = CreatePdfOrderUseCase.create(pdfConfigRepository,orderRepository,stripeGateway);
        const confirmPdfPaymentUseCase = ConfirmPdfPaymentUseCase.create(orderRepository);
        const downloadPdfUseCase = DownloadPdfUseCase.create(pdfConfigRepository,orderRepository,goalRepository,pdfGenerator);
        const previewPdfUseCase = PreviewPdfUseCase.create(goalRepository,pdfGenerator);
        const createPdfOrderRoute = CreatePdfOrderRoute.create(createPdfOrderUseCase);
        const stripeWebhookRoute = StripeWebhookRoute.create(confirmPdfPaymentUseCase);
        const downloadPdfRoute = DownloadPdfRoute.create(downloadPdfUseCase);
        const previewPdfRoute = PreviewPdfRoute.create(previewPdfUseCase);

        const api = ApiExpress.create([
          createUserRoute,
          updateUserRoute,
          deleteUserRoute,
          findUserByIdRoute,
          findUserByEmailRoute,
          createGoalRoute,
          addAmountToGoalRoute,
          withdrawAmountFromGoalRoute,
          findGoalsByUserIdRoute,
          findGoalByIdRoute,
          updateGoalRoute,
          deleteGoalRoute,
          loginRoute,
          meRoute,
          logoutRoute,
          forgotPasswordRoute,
          resetPasswordRoute,
          createPdfOrderRoute,
          stripeWebhookRoute,
          downloadPdfRoute,
          previewPdfRoute
        ], ENV);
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