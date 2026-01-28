import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class HealthService {
  /**
   * Function to check when running project
   * @returns success message
   */
  check() {
    return {
      success: true,
      message: 'Backend is running',
    };
  }
}
