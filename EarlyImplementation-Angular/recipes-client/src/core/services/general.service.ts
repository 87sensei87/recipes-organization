/*
 * File        : deneral.service.ts
 * Description : Used as main source for general logic
 * Author      : Kuts Vladyslav Ivanovich
 */

export class GeneralSrvc
{
    public static formatDate(timestamp: number): string
    { return new Date(timestamp).toLocaleString(); }
}