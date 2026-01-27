import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class HealthService {
  /**
   * Function to check when running project
   * @returns success message
   */
  check() {
    throw new NotFoundException('Error in backend');
    return {
      success: true,
      message: 'Backend is running',
    };
  }
}
