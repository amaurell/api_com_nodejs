
//
import { fastifySwagger } from '@fastify/swagger';

import 'dotenv/config';


import fastify from "fastify";
import { validatorCompiler, serializerCompiler, type ZodTypeProvider, jsonSchemaTransform } from 'fastify-type-provider-zod';
import { getCoursesByIdRoute } from './src/routes/get-course-by-id.ts';
import { getCoursesRoute } from './src/routes/get-courses.ts';
import { createCourseRoute } from './src/routes/create-course.ts';
import scalarAPIReferences from '@scalar/fastify-api-reference'

const server = fastify({
  logger: {
    transport: {
      target: 'pino-pretty',
      options: {
        translateTime: 'HH:MM:ss Z',
        ignore: 'pid,hostname',
      },
    },
  },
}).withTypeProvider<ZodTypeProvider>()

if (process.env.NODE_ENV === 'development'){
  server.register(fastifySwagger, {
  openapi: {
    info: {
      title: 'Desafio Node.js',
      version: '1.0.0',
    }
  },
  transform: jsonSchemaTransform,
})
server.register(scalarAPIReferences, {
    routePrefix: '/docs',
    configuration:{
      theme: 'kepler',
    }
})
}
server.setSerializerCompiler(serializerCompiler)
server.setValidatorCompiler(validatorCompiler)

server.register(createCourseRoute)
server.register(getCoursesByIdRoute)
server.register(getCoursesRoute)




/* ---------------------------
    START SERVER
   --------------------------- */
server.listen({ port: 3333 }).then(() => {
  console.log('HTTP server running')
})
