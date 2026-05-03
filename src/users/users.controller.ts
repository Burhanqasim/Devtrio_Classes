import { Body, Controller, DefaultValuePipe, Get, Param, ParseIntPipe, Patch, Post, Query, ValidationPipe } from '@nestjs/common';
import { CreateUserDto } from './dtos/create_user.dto';
import { PatchUserDto } from './dtos/patch-user.dto';
import { GetUserParamsDto } from './dtos/getUserParams.dto';
import { UsersService } from './providers/users.service';
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { QueueScheduler } from 'rxjs/internal/scheduler/QueueScheduler';


@Controller('users')
@ApiTags("Users")
export class UsersController {
  constructor (private readonly userService: UsersService) {}
  //     @Get()
  //       getHello(): string {
  //         return "Get all users";
  // }

  //     @Get('/:id?')
  //       getUserById(@Param() param: any, @Query() query: any): string {
  //         console.log(param, query);
  //         return "Get user by id";
  // }

  // @Get('/:id?')
  // getUserById(@Param("id", ParseIntPipe) id: number, @Query('size', ParseIntPipe) size: number): string {
  //   console.log(id, size);
  //   return "Get user by id";
  // }

  //     @Get('/:id/opt')
  //       getUserById(): string {

  //         return "Get user by id and option";
  // }

  // @Post()
  // createUser(@Body() body: any) {
  //   console.log(body);
  //   return "Create User"
  // }

  //   @Post()
  // createUser(@Body(new ValidationPipe()) createuserdto: CreateUserDto){
  //   console.log(createuserdto);
  //   return "Create User"
  // }

    @Post()
  createUser(@Body() createuserdto: CreateUserDto){
    return this.userService.createUser(createuserdto)
  }

  @Patch()
  updateUser(@Body() patchuserdto: PatchUserDto) {
    console.log(patchuserdto);
    return "Update User"
  }

  // @Get('/:id?')
  // getUserById(@Param() getUserparamsdto : GetUserParamsDto) : String {
  //   console.log(getUserparamsdto)
  //   return "Get user by id with Dto";
  // }

  @Get("/:id?")
  @ApiOperation({summary: "Fetch a register user by Id"})
  @ApiResponse({
    status: 200,
    description: "Fetch user successfully"
  })
  @ApiQuery({
    name: "size",
    type: "number",
    description: "Fetch number of user as per size",
    required: false,
    example: 10,
  })
  @ApiQuery({
    name: "page",
    type: "number",
    description: "The number of page that you want to return an api",
    required: false,
    example: 1
  })
  getAllUser(
    @Param() getUserParamsDto: GetUserParamsDto,
    @Query("size", new DefaultValuePipe(20), ParseIntPipe) size: number,
    @Query("page", new DefaultValuePipe(1), ParseIntPipe) page: number,
) {
    return this.userService.findAll(getUserParamsDto, size ,page);
  }

}
