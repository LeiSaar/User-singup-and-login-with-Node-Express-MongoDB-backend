import type {Request, Response, NextFunction} from "express"
import type {ParamsDictionary, Query} from "express-serve-static-core";
import {z} from "zod";  // zod is a typescript-first libarary for validating data at runtime. 
// It let you define schemas that describe what your data should look like and then check whether incoming data matches those rules. 

type RequestSchema = z.ZodType<{
    body?:unknown;
    query?:Query;
    params?:ParamsDictionary;
}>

// The following validation middleware acts like a security checkpoint between the client and our API. Before our application processes a request, it checks whether the incoming data has the expected structure and types. 
const validate = <T extends RequestSchema> (schema: T) => (req: Request, res: Response, next: NextFunction) => {
    // try {
    //     schema.parse({
    //         body: req.body,
    //         query: req.query,
    //         params: req.params
    //     })
    // } catch (e:any) {
    //     return res.status(400).send(e.errors);
    // }

    const result = schema.safeParse({
        body: req.body,
        query: req.query,
        params: req.params
    });

    //safeParse() has a predefined return type in Zod. 

    if (!result.success){
        return res.status(400).json({
            errors: result.error.issues
        });
    }

    const data = result.data as z.infer<T>;

    if (data.body !== undefined){
        req.body = data.body;
    }
    if (data.query !== undefined){
        req.query = data.query;
    }
    if (data.params !== undefined){
        req.params = data.params;
    }
    
    next();
};

export default validate;
