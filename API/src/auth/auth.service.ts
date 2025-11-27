import { Injectable, UnauthorizedException, BadRequestException, NotFoundException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../user/user.service';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { RegisterUserDto } from './dto/register-user.dto';
import { LoginUserDto } from './dto/login-user.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { ChangePasswordDto } from './dto/change-password.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly userService: UserService,
    private readonly prisma: PrismaService,
  ) {}

  // Register new user
  async register(registerDto: RegisterUserDto) {
    const user = await this.userService.create(registerDto);
    return user;
  }

  // Login existing user
  async login(loginDto: LoginUserDto): Promise<{ accessToken: string; user: any }> {
    const { emailId, password } = loginDto;

    // Find user including role
    const user = await this.userService.findByEmail(emailId);

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Check if user is active
    if (user.isActive === false) {
      throw new UnauthorizedException('Account is deactivated');
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Check if role exists
    if (!user.role) {
      throw new UnauthorizedException('User role not found');
    }

    // JWT payload
    const payload = {
      sub: user.id,
      emailId: user.emailId,
      firstName: user.firstName,
      lastName: user.lastName,
      roleName: user.role.name,
      roleId: user.role.id,
    };

    // Sign token
    const accessToken = this.jwtService.sign(payload);

    // Remove password before returning user
    const { password: _, ...userWithoutPassword } = user;

    return {
      accessToken,
      user: userWithoutPassword,
    };
  }

  // Validate user for JWT strategy
  async validateUser(emailId: string): Promise<any> {
    const user = await this.userService.findByEmail(emailId);
    if (!user) return null;

    const { password, ...result } = user;
    return result;
  }

  // Forgot Password - Verify email exists
  async forgotPassword(forgotPasswordDto: ForgotPasswordDto): Promise<{ message: string; emailExists: boolean }> {
    const { emailId } = forgotPasswordDto;

    const user = await this.prisma.user.findUnique({
      where: { emailId },
      select: { id: true, emailId: true, firstName: true, lastName: true },
    });

    if (!user) {
      throw new NotFoundException('Email address not found');
    }

    return {
      message: 'Email verified. You can now reset your password.',
      emailExists: true,
    };
  }

  // Reset Password - Direct reset without token
  async resetPassword(resetPasswordDto: ResetPasswordDto): Promise<{ message: string }> {
    const { emailId, newPassword } = resetPasswordDto;

    // Find user
    const user = await this.prisma.user.findUnique({
      where: { emailId },
      select: { id: true, emailId: true },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update user password
    await this.prisma.user.update({
      where: { id: user.id },
      data: { password: hashedPassword },
    });

    return { message: 'Password has been reset successfully' };
  }

  // Change Password for authenticated user
  async changePassword(userId: string, changePasswordDto: ChangePasswordDto): Promise<{ message: string }> {
    const { currentPassword, newPassword } = changePasswordDto;

    // Get user with password
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        password: true,
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Verify current password
    const isPasswordValid = await bcrypt.compare(currentPassword, user.password);
    if (!isPasswordValid) {
      throw new BadRequestException('Current password is incorrect');
    }

    // Check if new password is same as current
    const isSamePassword = await bcrypt.compare(newPassword, user.password);
    if (isSamePassword) {
      throw new BadRequestException('New password must be different from current password');
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update password
    await this.prisma.user.update({
      where: { id: userId },
      data: { password: hashedPassword },
    });

    return { message: 'Password changed successfully' };
  }
}