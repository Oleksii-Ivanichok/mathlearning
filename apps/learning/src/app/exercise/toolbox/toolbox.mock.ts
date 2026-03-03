import { Toolbox } from './toolbox.model';

export const mockToolboxes: Toolbox[] = [
  {
    title: 'Space R64[x,y,z,t]',
    buttons: [
      {
        title: '$Z$',
        expression: 'SPACE = Z[];',
        moveBack: 2,
        description: $localize`:@@toolbox.buttons.Z:Ring of integer numbers`,
      },
      {
        title: '$Zp$',
        expression: 'SPACE = Zp[];',
        moveBack: 2,
        description: $localize`:@@toolbox.buttons.Zp:Finite field Z/pZ. Set the module p with the MOD constant`,
      },
      {
        title: '$Zp32$',
        expression: 'SPACE = Zp32[];',
        moveBack: 2,
        description: $localize`:@@toolbox.buttons.Zp32:Finite field with 32 bit words. Set the module p with the MOD32 constant`,
      },
      {
        title: '$Z64$',
        expression: 'SPACE = Z64[];',
        moveBack: 2,
        description: $localize`:@@toolbox.buttons.Z64:Ring of integer numbers with 64 bit words`,
      },
      {
        title: '$Q$',
        expression: 'SPACE = Q[];',
        moveBack: 2,
        description: $localize`:@@toolbox.buttons.Q:Field of fractions over integer numbers Z`,
      },
      {
        title: '$R$',
        expression: 'SPACE = R[];',
        moveBack: 2,
        description: $localize`:@@toolbox.buttons.R:Real numbers`,
      },
      {
        title: '$R64$',
        expression: 'SPACE = R64[];',
        moveBack: 2,
        description: $localize`:@@toolbox.buttons.R64:Real number which based on double type with 64 bit word`,
      },
      {
        title: '$R128$',
        expression: 'SPACE = R128[];',
        moveBack: 2,
        description: $localize`:@@toolbox.buttons.R128:Floating-point 64-bit numbers equipped with optional 64-bit for the order`,
      },
      {
        title: '$C$',
        expression: 'SPACE = C[];',
        moveBack: 2,
        description: $localize`:@@toolbox.buttons.C:Complex numbers over R`,
      },
      {
        title: '$C64$',
        expression: 'SPACE = C64[];',
        moveBack: 2,
        description: $localize`:@@toolbox.buttons.C64:Complex numbers over R64`,
      },
      {
        title: '$C128$',
        expression: 'SPACE = C128[];',
        moveBack: 2,
        description: $localize`:@@toolbox.buttons.C128:Complex numbers over R128`,
      },
      {
        title: '$CZ$',
        expression: 'SPACE = CZ[];',
        moveBack: 2,
        description: $localize`:@@toolbox.buttons.CZ:Complex numbers over Z`,
      },
      {
        title: '$CZp$',
        expression: 'SPACE = CZp[];',
        moveBack: 2,
        description: $localize`:@@toolbox.buttons.CZp:Complex numbers over Zp`,
      },
      {
        title: '$CZp32$',
        expression: 'SPACE = CZp32[];',
        moveBack: 2,
        description: $localize`:@@toolbox.buttons.CZp32:Complex numbers over Zp32`,
      },
      {
        title: '$CZ64$',
        expression: 'SPACE = CZ64[];',
        moveBack: 2,
        description: $localize`:@@toolbox.buttons.CZ64:Complex numbers over Z64`,
      },
      {
        title: '$CQ$',
        expression: 'SPACE = CQ[];',
        moveBack: 2,
        description: $localize`:@@toolbox.buttons.CQ:Complex numbers over Q`,
      },
    ],
    children: [
      {
        title: 'Constants',
        buttons: [
          {
            title: 'FLOATPOS',
            expression: 'FLOATPOS = ;',
            moveBack: 1,
            description: $localize`:@@toolbox.constants.FLOATPOS_DESC:Number of decimal places after the decimal point, which should appear in the print (default = 2)`,
          },
          {
            title: 'MachineEpsilonR64',
            expression: 'MachineEpsilonR64 = ;',
            moveBack: 1,
            description: $localize`:@@toolbox.constants.MachineEpsilonR64_DESC:Machine Epsilon for number R64: binary places after the binary point (default = 36 bits)`,
          },
          {
            title: 'MachineEpsilonR',
            expression: 'MachineEpsilonR = ;',
            moveBack: 1,
            description: $localize`:@@toolbox.constants.MachineEpsilonR_DESC:Machine Epsilon for number R: decimal places after the decimal point (default = 29)`,
          },
          {
            title: 'MachineEpsilonR/Accuracy',
            expression: 'MachineEpsilonR = / ;',
            moveBack: 3,
            description: $localize`:@@toolbox.constants.MachineEpsilonR_Accuracy_DESC:MachineEpsilonR / Accuracy of rounding in arithmetic operations: decimal places after the decimal point (default = 29 / 34)`,
          },
          {
            title: 'MOD',
            expression: 'MOD = ;',
            moveBack: 1,
            description: $localize`:@@toolbox.constants.MOD_DESC:Module in the finite field Zp (default = 268435399)`,
          },
          {
            title: 'MOD32',
            expression: 'MOD32 = ;',
            moveBack: 1,
            description: $localize`:@@toolbox.constants.MOD32_DESC:Module in the finite field Zp32 (default = 268435399) must be less than 2^{31}`,
          },
          {
            title: 'MODbaseP',
            expression: 'MODbaseP =[,];',
            moveBack: 2,
            description: $localize`:@@toolbox.constants.MODbaseP_DESC:the basis [5,7] for MOD=5^n*7^m`,
          },
          {
            title: 'MODbaseP32',
            expression: 'MODbaseP32 =[,];',
            moveBack: 2,
            description: $localize`:@@toolbox.constants.MODbaseP32_DESC:the basis [5,7] for MOD32=5^n*7^m`,
          },
          {
            title: 'RADIAN',
            expression: 'RADIAN = ;',
            moveBack: 1,
            description: $localize`:@@toolbox.constants.RADIAN_DESC:Indicator of the angles measure: 1 = radians, 0 = degrees (default = 1)`,
          },
          {
            title: 'STEPBYSTEP',
            expression: 'STEPBYSTEP = ;',
            moveBack: 1,
            description: $localize`:@@toolbox.constants.STEPBYSTEP_DESC:Print the intermediate results: 1 = on, 0= off (default = 0)`,
          },
          {
            title: 'EXPAND',
            expression: 'EXPAND = ;',
            moveBack: 1,
            description: $localize`:@@toolbox.constants.EXPAND_DESC:Automatically expand all brackets: 1 = on, 0 = off (default = 1)`,
          },
          {
            title: 'SUBSTITUTION',
            expression: 'SUBSTITUTION = ;',
            moveBack: 1,
            description: $localize`:@@toolbox.constants.SUBSTITUTION_DESC:Replace all of the names by expressions, which were introduced earlier: 1 = on, 0 = off (default = 1)`,
          },
          {
            title: 'TIMEOUT',
            expression: 'TIMEOUT = ;',
            moveBack: 1,
            description: $localize`:@@toolbox.constants.TIMEOUT_DESC:Timeout for tasks in seconds. An integer number at range of [1sec.: 300sec.] (default value is 15 seconds).`,
          },
        ],
      },
    ],
  },
  {
    title: $localize`:@@symbols.title:Symbols`,
    children: [
      {
        title: $localize`:@@symbols.numbers_sets_inequalities:Numbers, sets, inequalities, Boolean operators`,
        buttons: [
          {
            title: '$i$',
            expression: '\\i',
            description: $localize`:@@symbols.numbers.i:Imaginary unit`,
          },
          {
            title: '$e$',
            expression: '\\e',
            description: $localize`:@@symbols.numbers.e:The base of the natural logarithm`,
          },
          {
            title: '$\\pi$',
            expression: '\\pi',
            description: $localize`:@@symbols.numbers.pi:The ratio of length of a circle to its diameter`,
          },
          {
            title: '$\\infty$',
            expression: '\\infty',
            description: $localize`:@@symbols.numbers.infinity:Infinity`,
          },
          {
            title: '$\\emptyset$',
            expression: '\\emptyset',
            description: $localize`:@@symbols.numbers.emptyset:Empty set`,
          },
          {
            title: '$\\cup$',
            expression: '\\cup',
            description: $localize`:@@symbols.numbers.union:Union of sets`,
          },
          {
            title: '$\\setminus$',
            expression: '\\setminus',
            description: $localize`:@@symbols.numbers.setminus:set minus`,
          },
          {
            title: '$\\triangle$',
            expression: '\\triangle',
            description: $localize`:@@symbols.numbers.symmetricminus:set symmetric minus`,
          },
          {
            title: "$'$",
            expression: "'",
            description: $localize`:@@symbols.numbers.complement:complement to the set`,
          },
          {
            title: '$\\cap$',
            expression: '\\cap',
            description: $localize`:@@symbols.numbers.intersection:Intersection of sets`,
          },
          {
            title: '(a,b)',
            expression: '\\(,\\)',
            moveBack: 3,
            description: $localize`:@@symbols.numbers.openinterval:open interval`,
          },
          {
            title: '[a,b]',
            expression: '\\[,\\]',
            moveBack: 3,
            description: $localize`:@@symbols.numbers.closedinterval:closed interval`,
          },
          {
            title: '(a,b]',
            expression: '\\(,\\]',
            moveBack: 3,
            description: $localize`:@@symbols.numbers.halfopeninterval:half-open interval`,
          },
          {
            title: '[a,b)',
            expression: '\\[,\\)',
            moveBack: 3,
            description: $localize`:@@symbols.numbers.halfclosedinterval:half-closed interval`,
          },
          {
            title: '$\\ge$',
            expression: '\\ge',
            description: $localize`:@@symbols.numbers.greaterorequal:greater or equal`,
          },
          {
            title: '$\\ne$',
            expression: '\\ne',
            description: $localize`:@@symbols.numbers.notequal:not equal`,
          },
          {
            title: '=',
            expression: '==',
            description: $localize`:@@symbols.numbers.equal:equal`,
          },
          {
            title: '$\\le$',
            expression: '\\le',
            description: $localize`:@@symbols.numbers.lessorequal:less or equal`,
          },
          {
            title: '$\\lor$',
            expression: '\\lor',
            description: $localize`:@@symbols.numbers.booleanor:boolean OR`,
          },
          {
            title: '$\\&$',
            expression: '\\&',
            description: $localize`:@@symbols.numbers.booleanand:boolean AND`,
          },
          {
            title: '$\\neg$',
            expression: '\\neg',
            description: $localize`:@@symbols.numbers.booleannegate:boolean NEGATE`,
          },
          {
            title: '$\\Leftrightarrow$',
            expression: '\\Leftrightarrow',
            description: $localize`:@@symbols.numbers.booleanequivalent:boolean equivalent`,
          },
          {
            title: '$\\implies$',
            expression: '\\implies',
            description: $localize`:@@symbols.numbers.booleanimplies:boolean IMPLIES`,
          },
        ],
      },
      {
        title: $localize`:@@symbols.othersymbols:Other symbols`,
        buttons: [
          {
            title: '$\\circ$',
            expression: '\\circ',
            description: $localize`:@@symbols.othersymbols.circle:Circle`,
          },
          {
            title: '$\\partial$',
            expression: '\\partial',
            description: $localize`:@@symbols.othersymbols.partialderivative:Partial derivative`,
          },
          {
            title: '$\\nabla$',
            expression: '\\nabla',
            description: $localize`:@@symbols.othersymbols.nabla:Nabla`,
          },
          {
            title: '$\\hbar$',
            expression: '\\hbar',
            description: $localize`:@@symbols.othersymbols.hbar:h crossed`,
          },
          {
            title: '$\\to$',
            expression: '\\to',
            description: $localize`:@@symbols.othersymbols.arrow:Arrow`,
          },
          {
            title: '$\\perp$',
            expression: '\\perp',
            description: $localize`:@@symbols.othersymbols.perpendicular:Perpendicular`,
          },
          {
            title: '$\\parallel$',
            expression: '\\parallel',
            description: $localize`:@@symbols.othersymbols.parallel:Parallel lines`,
          },
          {
            title: '$\\angle$',
            expression: '\\angle',
            description: $localize`:@@symbols.othersymbols.angle:Angle`,
          },
          {
            title: '$\\smile$',
            expression: '\\smile',
            description: $localize`:@@symbols.othersymbols.arc:Arc of a circle`,
          },
          {
            title: '$\\equiv$',
            expression: '\\equiv',
            description: $localize`:@@symbols.othersymbols.equivalence:Equivalence`,
          },
          {
            title: '$\\square$',
            expression: '\\square',
            description: $localize`:@@symbols.othersymbols.square:Square`,
          },
          {
            title: '$\\blacksquare$',
            expression: '\\blacksquare',
            description: $localize`:@@symbols.othersymbols.blackSquare:Black square`,
          },
          {
            title: '$\\approx$',
            expression: '\\approx',
            description: $localize`:@@symbols.othersymbols.approximatelyEqual:Approximately equal`,
          },
          {
            title: '$\\sim$',
            expression: '\\sim',
            description: $localize`:@@symbols.othersymbols.similarity:Similarity`,
          },
          {
            title: '$\\in$',
            expression: '\\in',
            description: $localize`:@@symbols.othersymbols.belongs:Belongs`,
          },
          {
            title: '$\\notin$',
            expression: '\\notin',
            description: $localize`:@@symbols.othersymbols.notBelong:Not belong`,
          },
          {
            title: '$\\owns$',
            expression: '\\owns',
            description: $localize`:@@symbols.othersymbols.contains:Contains`,
          },
          {
            title: '$\\subset$',
            expression: '\\subset',
            description: $localize`:@@symbols.othersymbols.subset:Subset`,
          },
          {
            title: '$\\subseteq$',
            expression: '\\subseteq',
            description: $localize`:@@symbols.othersymbols.included:Included`,
          },
          {
            title: '$\\supset$',
            expression: '\\supset',
            description: $localize`:@@symbols.othersymbols.superset:Superset`,
          },
          {
            title: '$\\supseteq$',
            expression: '\\supseteq',
            description: $localize`:@@symbols.othersymbols.notStrictlyIncluded:Not strictly included`,
          },
          {
            title: '$\\exists$',
            expression: '\\exists',
            description: $localize`:@@symbols.othersymbols.exists:Exists`,
          },
          {
            title: '$\\nexists$',
            expression: '\\nexists',
            description: $localize`:@@symbols.othersymbols.notExist:Not exist`,
          },
          {
            title: '$\\forall$',
            expression: '\\forall',
            description: $localize`:@@symbols.othersymbols.forAll:For all`,
          },
        ],
      },
    ],
  },
  {
    title: $localize`:@@numbers_polynomials.title:Numbers, polynomials`,
    children: [
      {
        title: $localize`:@@numbers.title:Numbers`,
        buttons: [
          {
            title: 'max(a,b)',
            expression: '\\max(,)',
            moveBack: 2,
            description: $localize`:@@numbers.max_desc:The largest of the two numbers`,
          },
          {
            title: 'min(a,b)',
            expression: '\\min(,)',
            moveBack: 2,
            description: $localize`:@@numbers.min_desc:The smallest of the two numbers`,
          },
          {
            title: 'abs()',
            expression: '\\abs()',
            moveBack: 1,
            description: $localize`:@@numbers.abs_desc:Absolute value of the number`,
          },
          {
            title: 'sign()',
            expression: '\\sign()',
            moveBack: 1,
            description: $localize`:@@numbers.sign_desc:Sign of the number`,
          },
          {
            title: 'round()',
            expression: '\\round()',
            moveBack: 1,
            description: $localize`:@@numbers.round_desc:The number rounded to the nearest`,
          },
          {
            title: 'floor()',
            expression: 'floor()',
            moveBack: 1,
            description: $localize`:@@numbers.floor_desc:Greatest integer that does not exceed this`,
          },
          {
            title: 'ceil()',
            expression: '\\ceil()',
            moveBack: 1,
            description: $localize`:@@numbers.ceil_desc:Smallest integer which is not less than a given number`,
          },
          {
            title: 'isZero()',
            expression: '\\isZero()',
            moveBack: 1,
            description: $localize`:@@numbers.isZero_desc:Is equal to zero?`,
          },
          {
            title: 'isOne()',
            expression: '\\isOne()',
            moveBack: 1,
            description: $localize`:@@numbers.isOne_desc:Is equal to one?`,
          },
          {
            title: 'isEven()',
            expression: '\\isEven()',
            moveBack: 1,
            description: $localize`:@@numbers.isEven_desc:Is even?`,
          },
          {
            title: 'isNegative()',
            expression: '\\isNegative()',
            moveBack: 1,
            description: $localize`:@@numbers.isNegative_desc:Is strictly negative?`,
          },
          {
            title: 'isInfinite()',
            expression: '\\isInfinite()',
            moveBack: 1,
            description: $localize`:@@numbers.isInfinite_desc:Is infinity?`,
          },
          {
            title: 'random(bits)',
            expression: 'SPACE=Z[x,y];\\randomNumber();',
            moveBack: 2,
            description: $localize`:@@numbers.random_desc:The random number with b bits`,
          },
        ],
      },
      {
        title: $localize`:@@integers.title:Integers`,
        buttons: [
          {
            title: 'div(a,b)',
            expression: '\\div(,)',
            moveBack: 2,
            description: $localize`:@@integers.div_desc:The integral part of the quotient a/b`,
          },
          {
            title: 'rem(a,b)',
            expression: '\\rem(,)',
            moveBack: 2,
            description: $localize`:@@integers.rem_desc:The remainder of a divided by b`,
          },
          {
            title: 'divRem(a,b)',
            expression: '\\divRem(,)',
            moveBack: 2,
            description: $localize`:@@integers.divRem_desc:The integral part and remainder of a divided by b`,
          },
          {
            title: 'mod(a,m)',
            expression: '\\mod(,)',
            moveBack: 2,
            description: $localize`:@@integers.mod_desc:The remainder of a divided by m in the range: [0, m-1 ]`,
          },
          {
            title: 'Mod(a,m)',
            expression: '\\Mod(,)',
            moveBack: 2,
            description: $localize`:@@integers.Mod_desc:The remainder of a divided by m in the range: [-(m-1)div 2, m div 2]`,
          },
          {
            title: 'factor(a)',
            expression: '\\factor()',
            moveBack: 1,
            description: $localize`:@@integers.factor_desc:Factors of this integer number`,
          },
          {
            title: 'a!',
            expression: 'a!',
            moveBack: 1,
            description: $localize`:@@integers.factorial_desc:Factorial`,
          },
          {
            title: 'GCD(a,b)',
            expression: '\\GCD(,)',
            moveBack: 2,
            description: $localize`:@@integers.GCD_desc:GCD`,
          },
          {
            title: 'extendedGCD(a,b)',
            expression: '\\extendedGCD(,)',
            moveBack: 2,
            description: $localize`:@@integers.extendedGCD_desc:[GCD,A,B] GCD and Bezout coefficients (A,B): aA+bB=GCD`,
          },
          {
            title: 'modInverse(a,m)',
            expression: '\\modInverse(,)',
            moveBack: 2,
            description: $localize`:@@integers.modInverse_desc:The inverse of a modulo m: a * b = 1 mod m. (b exists iff GCD (a, m) = 1.)`,
          },
          {
            title: 'JacobiSymbol(,)',
            expression: '\\JacobiSymbol(,);',
            moveBack: 3,
            description: $localize`:@@integers.JacobiSymbol_desc:Jacobi Symbol`,
          },
        ],
      },
      {
        title: $localize`:@@fractions_rational_functions.title:Fractions and rational functions`,
        buttons: [
          {
            title: 'num(fr)',
            expression: '\\num()',
            moveBack: 1,
            description: $localize`:@@fractions_rational_functions.num_desc:numerator`,
          },
          {
            title: 'denom(fr)',
            expression: '\\denom()',
            moveBack: 1,
            description: $localize`:@@fractions_rational_functions.denom_desc:denominator`,
          },
          {
            title: 'cancel(fr)',
            expression: '\\cancel()',
            moveBack: 1,
            description: $localize`:@@fractions_rational_functions.cancel_desc:Cancel this fraction`,
          },
          {
            title: 'quotientAndRemainder(fr)',
            expression: '\\quotientAndRemainder()',
            moveBack: 1,
            description: $localize`:@@fractions_rational_functions.quotientAndRemainder_desc:Quotient and remainder when divided numerator by the denominator`,
          },
          {
            title: 'quotient(fr)',
            expression: '\\quotient()',
            moveBack: 1,
            description: $localize`:@@fractions_rational_functions.quotient_desc:Quotient when divided numerator by the denominator`,
          },
          {
            title: 'remainder(fr)',
            expression: '\\remainder()',
            moveBack: 1,
            description: $localize`:@@fractions_rational_functions.remainder_desc:Remainder when divided numerator by the denominator`,
          },
          {
            title: 'quotientAndRemainder(fr,x)',
            expression: '\\quotientAndRemainder(,)',
            moveBack: 2,
            description: $localize`:@@fractions_rational_functions.quotientAndRemainder_x_desc:Quotient and remainder when divided numerator by the denominator`,
          },
          {
            title: 'quotient(fr,x)',
            expression: '\\quotient(,)',
            moveBack: 2,
            description: $localize`:@@fractions_rational_functions.quotient_x_desc:Quotient when divided numerator by the denominator`,
          },
          {
            title: 'remainder(fr,x)',
            expression: '\\remainder(,)',
            moveBack: 2,
            description: $localize`:@@fractions_rational_functions.remainder_x_desc:Remainder when divided numerator by the denominator`,
          },
          {
            title: 'properForm(fr)',
            expression: '\\properForm();',
            moveBack: 2,
            description: $localize`:@@fractions_rational_functions.properForm_desc:get integer part plus proper fraction`,
          },
        ],
      },
      {
        title: $localize`:@@polynomials.title:Polynomials`,
        buttons: [
          {
            title: 'random(d_1,..,d_n,density,bits)',
            expression: 'SPACE=Z[x,y];\\randomPolynom(2, 2, 100, 5);',
            description: $localize`:@@polynomials.random_desc:random polynomial with: d_1=highes degree_1,..,d_n=highes degree_n ,density=density in percents, bits= number of bits in coefficients`,
          },
          {
            title: 'GCD(f,g)',
            expression: '\\GCD(,);',
            moveBack: 3,
            description: $localize`:@@polynomials.GCD_desc:greatest common divisor`,
          },
          {
            title: 'LCM(f,g)',
            expression: '\\LCM(,);',
            moveBack: 3,
            description: $localize`:@@polynomials.LCM_desc:least common multiple`,
          },
          {
            title: 'resultant(f,g)',
            expression: '\\resultant(,);',
            moveBack: 3,
            description: $localize`:@@polynomials.resultant_desc:resultant`,
          },
          {
            title: 'discriminant(f)',
            expression:
              'SPACE=Z[q,r,s,x]; p=x^4+q*x^2+r*x+s; \\discriminant(p);',
            description: $localize`:@@polynomials.discriminant_desc:discriminant`,
          },
          {
            title: 'leadingCoeff()',
            expression: '\\leadingCoeff();',
            moveBack: 2,
            description: $localize`:@@polynomials.leadingCoeff_desc:leading coefficient, it is a number or a polynomial with a smaller number of variables`,
          },
          {
            title: 'value(f(x),[a])',
            expression: '\\value(,[]);',
            moveBack: 5,
            description: $localize`:@@polynomials.value_f_x_desc:Calculation of the value of the one variable polynomial f(x) at the point x=a`,
          },
          {
            title: 'value(f(x,y),[a,b])',
            expression: '\\value(,[,]);',
            moveBack: 6,
            description: $localize`:@@polynomials.value_f_xy_desc:Calculation of the value of a polynomial of several variables f(x,y) at the point (x,y)=(a,b)`,
          },
          {
            title: 'rootsOfPolynomial()',
            expression: 'SPACE = Q[x];b = \\solve(x^2 + 3x - 6 = 0);',
            moveBack: 1,
            description: $localize`:@@polynomials.rootsOfPolynomial_desc:Roots of polynomial`,
          },
          {
            title: 'realRootsOfPolynomial()',
            expression: 'SPACE = R64[x];b = \\solve(x^3+8);',
            moveBack: 1,
            description: $localize`:@@polynomials.realRootsOfPolynomial_desc:Real roots of polynomial`,
          },
          {
            title: 'complexRootsOfPolynomial()',
            expression: 'SPACE = C64[x];b = \\solve(x^3+8);',
            moveBack: 1,
            description: $localize`:@@polynomials.complexRootsOfPolynomial_desc:Complex roots of polynomial`,
          },
          {
            title: 'solveNAE(f,g,...,h)',
            expression:
              'SPACE = R64[x, y]; \\solveNAE(x^2 + y^2 - 4, y - x^2);',
            moveBack: 1,
            description: $localize`:@@polynomials.solveNAE_desc:get solution f nonlinear algebraic equations: f=0,g=0,...,h=0`,
          },
          {
            title: 'degrees(f)',
            expression: '\\degrees();',
            moveBack: 2,
            description: $localize`:@@polynomials.degrees_desc:highest degree in each variable (in order of decreasing numbers of variables)`,
          },
          {
            title: 'degree(f)',
            expression: '\\degree();',
            moveBack: 2,
            description: $localize`:@@polynomials.degree_desc:polynomial degree (for leading variable)`,
          },
          {
            title: 'groebner(f,..,g)',
            expression:
              'SPACE = Z[x, y, z]; \\groebner(x^4y^3 + 2xy^2 + 3x + 1, x^3y^2 + x^2, x^4y + z^2 + xy^4 + 3);',
            description: $localize`:@@polynomials.groebner_desc:Groebner basis of polynomial ideal, generated by f,..,g`,
          },
          {
            title: 'reduceByGB(f,[p,..,q])',
            expression:
              'SPACE = Q[x, y, z];\\reduceByGB(5y^2 + 3x^2 + z^2, [y + x, 5z^2 + 5z]);',
            description: $localize`:@@polynomials.reduceByGB_desc:reduces polynomial f with given set of polynomial p,..,q.`,
          },
          {
            title: 'PRS(a,b)',
            expression: '\\PRS(,)',
            moveBack: 2,
            description: $localize`:@@polynomials.PRS_desc:polynomial remainder sequence of two polynomials (unsigned)`,
          },
          {
            title: 'GCDNumCf(p)',
            expression: '\\GCDNumPolCoeffs()',
            moveBack: 1,
            description: $localize`:@@polynomials.GCDNumCf_desc:GCD of the polynomial numerical coefficients`,
          },
          {
            title: 'GCDHCf(p,z)',
            expression: '\\GCDHPolCoeffs()',
            moveBack: 1,
            description: $localize`:@@polynomials.GCDHCf_desc:GCD of the polynomial coefficients of the highest variable, i.e. a polynomial of all other variables`,
          },
          {
            title: 'quotientAndRemainder(a,b,x)',
            expression: '\\quotientAndRemainder(,,);',
            moveBack: 3,
            description: $localize`:@@polynomials.quotientAndRemainder_a_b_x_desc:Quotient and remainder when divided a by b, with main variable x`,
          },
          {
            title: 'quotient(a,b,x)',
            expression: '\\quotient(,,);',
            moveBack: 3,
            description: $localize`:@@polynomials.quotient_a_b_x_desc:Quotient when divided a by b, with main variable x`,
          },
          {
            title: 'remainder(a,b,x)',
            expression: '\\remainder(,,);',
            moveBack: 3,
            description: $localize`:@@polynomials.remainder_a_b_x_desc:Remainder when divided a by b, with main variable x`,
          },
          {
            title: 'extendedGCD(a,b)',
            expression:
              'SPACE=Q[x,y]; a=3xy+1; b=4y+x;V=\\extendedGCD(a,b); v=\\elementOf(V); c= a v_{2}+b v_{3}; \\print(c, v_{1},v_{2}, v_{3});',
            moveBack: 2,
            description: $localize`:@@polynomials.extendedGCD_a_b_desc:[GCD,A,B] GCD and Bezout coefficients (A,B): aA+bB=GCD for polynomials over the field. The highest variable is the main. The polynomial coefficients belong to the field of fractions.`,
          },
          {
            title: 'toVectorDence(p)',
            expression: '\\toVectorDence();',
            moveBack: 2,
            description: $localize`:@@polynomials.toVectorDence_desc:vector with polynomial coefficients of highest variable. Its length is equal highest degree plus one.`,
          },
          {
            title: 'toVectorSparce(p)',
            expression: '\\toVectorSparce();',
            moveBack: 2,
            description: $localize`:@@polynomials.toVectorSparce_desc:vector with 2 n components. First n components are the nonzero coefficients. Last n components are their degrees.`,
          },
          {
            title: 'vectorToPolynom([])',
            expression: '\\vectorToPolynom();',
            moveBack: 2,
            description: $localize`:@@polynomials.vectorToPolynom_desc:is a polynomial of one variable which coefficients are the components of this vector.`,
          },
        ],
      },
    ],
  },
  {
    title: $localize`:@@matrices.title:Matrices`,
    children: [
      {
        title: $localize`:@@matrices_and_linear_systems.title:Matrices and linear systems`,
        buttons: [
          {
            title: 'solveLAE',
            expression: 'M=[[1,2],[3,1]]; b=[1,1]; \\solve(M,b);',
            description: $localize`:@@solveLAE_desc:Solve linear systems Ax=b. Input: (A,b) or (extA), extA is extended matrix`,
          },
          {
            title: 'cholesky',
            expression: 'M=[[3,2],[2,4]]; \\cholesky(M);',
            description: $localize`:@@cholesky_desc:factorization of a symmetric positive definite matrix M. Returns [L, L^{- 1}], where L*L^T = M.`,
          },
          {
            title: 'transpose',
            expression: '^{T};',
            description: $localize`:@@transpose_desc:Transpose`,
          },
          {
            title: 'inverse',
            expression: '^{-1};',
            description: $localize`:@@inverse_desc:Inverse`,
          },
          {
            title: 'adjoint',
            expression: '\\adjoint();',
            description: $localize`:@@adjoint_desc:Adjoint`,
          },
          {
            title: 'det',
            expression: '\\det();',
            description: $localize`:@@det_desc:Determinant`,
          },
          {
            title: 'detL',
            expression: '\\detL(n,[p(x,y),x,q(x,y),y]);',
            description: $localize`:@@detL_desc:Lagutinski determinant of order n with respect to the differentiation  p(x,y)dx+q(x,y)dy`,
          },
          {
            title: 'conjugate',
            expression: '^{\\ast};',
            description: $localize`:@@conjugate_desc:Conjugate`,
          },
          {
            title: 'SVD',
            expression: '\\SVD();',
            description: $localize`:@@SVD_desc:Singular Value Decomposition`,
          },
          {
            title: 'QR',
            expression: '\\QR();',
            description: $localize`:@@QR_desc:orthogonal QR decomposition of matrix`,
          },
          {
            title: 'genInverse',
            expression: '^{+};',
            description: $localize`:@@genInverse_desc:Generalized inverse Murr-Penrose matrix`,
          },
          {
            title: 'pseudoInverse',
            expression: '\\pseudoInverse();',
            description: $localize`:@@pseudoInverse_desc:pseudo inverse P: P=PAP, A=APA. It is obtained by P(A)=WSM/det^2 .`,
          },
          {
            title: 'toEchelonForm',
            expression: '\\toEchelonForm();',
            description: $localize`:@@toEchelonForm_desc:Echelon form`,
          },
          {
            title: 'rank',
            expression: '\\rank();',
            description: $localize`:@@rank_desc:rank of matrix`,
          },
          {
            title: 'kernel',
            expression: '\\kernel();',
            description: $localize`:@@kernel_desc:Kernel`,
          },
          {
            title: 'maxAbs',
            expression: '\\maxAbs();',
            description: $localize`:@@maxAbs_desc:maximum of the absolute value of elements`,
          },
          {
            title: 'normF',
            expression: '\\normF();',
            description: $localize`:@@normF_desc:Frobenius norm`,
          },
          {
            title: 'charPolynom',
            expression: '\\charPolynom();',
            description: $localize`:@@charPolynom_desc:Characteristic polynomial`,
          },
          {
            title: 'LSUWMdet',
            expression:
              'SPACE=Q[]; A=[[2,3],[4,6]]; F=\\LSUWMdet(A); f=\\elementOf(F);L=f_{1}; S=f_{2};U=f_{3}; W=f_{4};M=f_{5}; D=f_{6}; d=\\elementOf(D); det=d_{1,1}; A_f=L*S*U; P=1/det^2*(W*S*M); A_p=A*P*A; \\print(L,S,U,W,M,det,P,A_f,A_p );',
            description: $localize`:@@LSUWMdet_desc:[L,S,U,W,M,det], A = LSU, P(A)=WSM/det^2 is pseudoInverse of A, det is greatest angular minor`,
          },
          {
            title: 'LSU',
            expression:
              'SPACE=Q[]; A=[[2,3],[4,6]]; F=\\LSU(A); f=\\elementOf(F); L=f_{1}; S=f_{2}; U=f_{3}; A_1=L*S*U; \\print(L,S,U,A_1);',
            description: $localize`:@@LSU_desc:LSU-decomposition: A=L*S*U`,
          },
          {
            title: 'BruhatDecomposition',
            expression: '\\BruhatDecomposition();',
            description: $localize`:@@BruhatDecomposition_desc:Bruhat decomposition`,
          },
          {
            title: 'random(n,m,density,bits)',
            expression: 'SPACE=Z[x,y];\\randomMatrix(2, 2, 100, 5);',
            description: $localize`:@@random_n_m_density_bits_desc:random matrix with numbers: n=number of rows, m=number of columns, density=density in percents, bits= число бит в коеффициентах`,
          },
          {
            title: 'random(n,m,dens,d1,.,dk,dens,bits)',
            expression:
              'SPACE=Z[x,y,z];\\randomMatrix(2, 2, 100, 1,1,1,50, 5);',
            description: $localize`:@@random_n_m_dens_d1_dk_density_bits_desc:random matrix with polynomials: n=number of rows, m=number of columns, density=density in percents, (d1,..,dn, den,bits) - the type of random polynomials`,
          },
          {
            title: 'submatrix(M,r1,Nr,c1,Nc)',
            expression: '\\submatrix(A,1,1,1,1);',
            moveBack: 10,
            description: $localize`:@@submatrix_desc:submatrix of matrix M with Nr rows (r1-first row) and Nc columns ( c1-first column)`,
          },
          {
            title: 'sylvester(p,q,type)',
            expression: '\\sylvester(, ,);',
            moveBack: 4,
            description: $localize`:@@sylvester_desc:Sylvester matrix formed by the coefficients of two polynomials`,
          },
        ],
      },
      {
        title: $localize`:@@matrices_over_Z.title:Matrices over Z`,
        buttons: [
          {
            title: 'LDUm',
            expression: 'SPACE=Z[];  A=[[5,2],[3,2]]; \\LDUm(A);',
            moveBack: 2,
            description: $localize`:@@LDUm_desc:triangular factorization of this matrix: A=L*D*U`,
          },
          {
            title: 'PlduQwk',
            expression: 'SPACE=Z[];\\PlduQwk();',
            moveBack: 2,
            description: $localize`:@@PlduQwk_desc:permutation matrices P,Q;  factorization of A=P*l*d*u*Q and A^{-1}=Q^{T}*w*d*k*P^{T}`,
          },
          {
            title: 'LDUWK',
            expression: 'SPACE=Z[];\\LDUWK();',
            moveBack: 2,
            description: $localize`:@@LDUWK_desc:triangular factorization of A=L*D*U and A^{-1}=W*D*K`,
          },
          {
            title: 'WDK',
            expression: 'SPACE=Z[]; \\WDK();',
            moveBack: 2,
            description: $localize`:@@WDK_desc:triangular factorization of inverse matrix A^{-1}=W*D*K`,
          },
        ],
      },
      {
        title: $localize`:@@linear_programming_Q_R64_R.title:Linear programming (Q,R64,R)`,
        buttons: [
          {
            title: 'SimplexMax',
            expression:
              'SPACE=Q[];A=[[1,3],[2,1]];b=[3,2];c=[8,6];\\SimplexMax(A,b,c);',
            description: $localize`:@@SimplexMax_desc:We find vector x: Ax<=b, c*x --> max`,
          },
          {
            title: 'SimplexMin',
            expression:
              'SPACE=Q[];A=[[3,4],[2,1]];b=[3,1];c=[-2,-1];\\SimplexMin(A,b,c);',
            moveBack: 2,
            description: $localize`:@@SimplexMin_desc:We find vector x: Ax<=b, c*x --> min`,
          },
        ],
      },
    ],
  },
  {
    title: $localize`:@@Functions_title:Functions`,
    children: [
      {
        title: $localize`:@@ElementaryFunctions_title:Elementary functions`,
        buttons: [
          {
            title: 'ln',
            expression: '\\ln()',
            moveBack: 1,
            description: $localize`:@@NaturalLogarithm_desc:Natural logarithm`,
          },
          {
            title: 'lg',
            expression: '\\lg()',
            moveBack: 1,
            description: $localize`:@@DecimalLogarithm_desc:Decimal logarithm`,
          },
          {
            title: 'sin',
            expression: '\\sin()',
            moveBack: 1,
            description: $localize`:@@Sine_desc:Sine`,
          },
          {
            title: 'cos',
            expression: '\\cos()',
            moveBack: 1,
            description: $localize`:@@Cosine_desc:Cosine`,
          },
          {
            title: 'tg',
            expression: '\\tg()',
            moveBack: 1,
            description: $localize`:@@Tangent_desc:Tangent`,
          },
          {
            title: 'ctg',
            expression: '\\ctg()',
            moveBack: 1,
            description: $localize`:@@Cotangent_desc:Cotangent`,
          },
          {
            title: 'arcsin',
            expression: '\\arcsin()',
            moveBack: 1,
            description: $localize`:@@Arcsine_desc:Arcsine`,
          },
          {
            title: 'arccos',
            expression: '\\arccos()',
            moveBack: 1,
            description: $localize`:@@Arccosine_desc:Arccosine`,
          },
          {
            title: 'arctg',
            expression: '\\arctg()',
            moveBack: 1,
            description: $localize`:@@Arctangent_desc:Arctangent`,
          },
          {
            title: 'arcctg',
            expression: '\\arcctg()',
            moveBack: 1,
            description: $localize`:@@Arccotangent_desc:Arccotangent`,
          },
          {
            title: 'sh',
            expression: '\\sh()',
            moveBack: 1,
            description: $localize`:@@HyperbolicSine_desc:Hyperbolic sine`,
          },
          {
            title: 'ch',
            expression: '\\ch()',
            moveBack: 1,
            description: $localize`:@@HyperbolicCosine_desc:Hyperbolic cosine`,
          },
          {
            title: 'th',
            expression: '\\th()',
            moveBack: 1,
            description: $localize`:@@HyperbolicTangent_desc:Hyperbolic tangent`,
          },
          {
            title: 'cth',
            expression: '\\cth()',
            moveBack: 1,
            description: $localize`:@@HyperbolicCotangent_desc:Hyperbolic cotangent`,
          },
          {
            title: 'arcsh',
            expression: '\\arcsh()',
            moveBack: 1,
            description: $localize`:@@HyperbolicArcsine_desc:Hyperbolic arcsine`,
          },
          {
            title: 'arcch',
            expression: '\\arcch()',
            moveBack: 1,
            description: $localize`:@@HyperbolicArccosine_desc:Hyperbolic arccosine`,
          },
          {
            title: 'arcth',
            expression: '\\arcth()',
            moveBack: 1,
            description: $localize`:@@HyperbolicArctangent_desc:Hyperbolic arctangent`,
          },
          {
            title: 'arccth',
            expression: '\\arccth()',
            moveBack: 1,
            description: $localize`:@@HyperbolicArccotangent_desc:Hyperbolic arccotangent`,
          },
          {
            title: 'exp',
            expression: '\\exp()',
            moveBack: 1,
            description: $localize`:@@ExponentialFunction_desc:Exponential function`,
          },
          {
            title: '$\\sqrt{}$',
            expression: '\\sqrt()',
            moveBack: 1,
            description: $localize`:@@SquareRoot_desc:Square root`,
          },
        ],
      },
      {
        title: $localize`:@@OtherFunctions_title:Other functions`,
        buttons: [
          {
            title: '$\\log_a(x)$',
            expression: '\\log(a, x);',
            description: $localize`:@@LogarithmGivenBase_desc:Logarithm with given base`,
          },
          {
            title: '$\\sqrt[n]{a}$',
            expression: '\\rootOf(a, n);',
            description: $localize`:@@NthRoot_desc:nth root`,
          },
          {
            title: '$\\int \\! f \\ \\mathrm{d}x$',
            expression: '\\int(f) d x;',
            description: $localize`:@@Integral_desc:Integral`,
          },
          {
            title: '$D(f)$',
            expression: '\\D(f);',
            description: $localize`:@@Derivative_desc:Derivative`,
          },
          {
            title: '$D_{x}(f)$',
            expression: '\\D(f, x);',
            description: $localize`:@@DerivativeRespectToX_desc:Derivative with respect to x`,
          },
          {
            title: '$D_{x}^{(n)}(f)$',
            expression: '\\D(f, x^n);',
            description: $localize`:@@DerivativeHigherOrderN_desc:Derivative of higher order n`,
          },
          {
            title: '$\\lim_{x \\to a}(f)$',
            expression: '\\lim_{x \\to a}(f);',
            description: $localize`:@@Limit_desc:Limit`,
          },
          {
            title: '$\\binom n k$',
            expression: '\\binom(n, k);',
            description: $localize`:@@BinomialCoefficient_desc:Binomial coefficient`,
          },
          {
            title: 'abs',
            expression: '\\abs()',
            moveBack: 1,
            description: $localize`:@@AbsoluteValue_desc:Absolute value`,
          },
          {
            title: 'sign',
            expression: '\\sign()',
            moveBack: 1,
            description: $localize`:@@SignNumberPolynomial_desc:Sign of number and polynomial (the first coefficient)`,
          },
          {
            title: 'a!',
            expression: 'a!',
            moveBack: 1,
            description: $localize`:@@Factorial_desc:Factorial`,
          },
          {
            title: '$\\Gamma(x)$',
            expression: '\\Gamma()',
            moveBack: 1,
            description: $localize`:@@GammaFunction_desc:Gamma function`,
          },
          {
            title: 'Beta(x,y)',
            expression: '\\Beta(x, y);',
            description: $localize`:@@BetaFunction_desc:Beta function`,
          },
          {
            title: 'AGM(x,y)',
            expression: '\\AGM(,);',
            moveBack: 3,
            description: $localize`:@@ArithmeticGeometricMean_desc:arithmetic-geometric mean`,
          },
          {
            title: 'MAGM(x,y)',
            expression: '\\MAGM(,);',
            moveBack: 3,
            description: $localize`:@@ModifiedArithmeticGeometricMean_desc:modified arithmetic-geometric mean`,
          },
          {
            title: 'GHM(x,y)',
            expression: '\\GHM(,);',
            moveBack: 3,
            description: $localize`:@@GeometricHarmonicMean_desc:geometric-harmonic mean`,
          },
          {
            title: 'BessJ(n,x)',
            expression: '\\BesselJ(n,x);',
            description: $localize`:@@BesselJnX_desc:BesselJ(n,x)`,
          },
          {
            title: 'BessY(n,x)',
            expression: '\\BesselY(n,x);',
            description: $localize`:@@BesselYnX_desc:BesselY(n,x)`,
          },
          {
            title: 'LegP(n,x)',
            expression: '\\LegendreP(n,x);',
            description: $localize`:@@LegendrePolynomials_desc:Legendre polynomials: LegendreP(n,x)=1/(2n) sum_{k=0}^{n}binom(n,k)^2(x-1)^{n-k}(x+1)^k`,
          },
          {
            title: 'LegP(n,m,x)',
            expression: '\\LegendreP(n,m,x);',
            description: $localize`:@@AssociatedLegendrePolynomials_desc:Associated Legendre polynomials: LegendreP(n,m,x)=P_n^m(x)=(-1)^m(1-x^2)^{m/2}(d/d x^m)P(n,x)`,
          },
          {
            title: 'sphHarm',
            expression: '\\sphericalHarmonic(n,m,\\theta,\\phi);',
            description: $localize`:@@SphericalHarmonic_desc:Spherical Harmonic: sphericalHarmonic(n,m,theta,phi)=[P(n,m,cos(theta))*cos(m*phi), P(n,m,cos(theta))*sin(m*phi)]. It is solution of Laplace's equation in spherical coordinates.`,
          },
          {
            title: 'sphHarmR',
            expression: '\\sphericalHarmonicR(n,m,r,\\theta,\\phi);',
            description: $localize`:@@SphericalHarmonicR_desc:sphericalHarmonicR(n,m,r,theta,phi)=r^n sphericalHarmonic(n,m,theta,phi)`,
          },
          {
            title: 'sphHarmCart',
            expression: '\\sphericalHarmonicCart(n,m,x,y,z);',
            description: $localize`:@@SphericalHarmonicCart_desc:Spherical Harmonic in Cartesian coordinates: sphericalHarmonicCart(n,m,x,y,z)=sphericalHarmonic(n,m,theta,phi) for r=sqrt(x^2+y^2+z^2), z=r*cos(theta), x=r*sin(theta)cos(phi), y=r*sin(theta)sin(phi)`,
          },
          {
            title: 'sphHarmRCart',
            expression: '\\sphericalHarmonicRCart(n,m,x,y,z);',
            description: $localize`:@@SphericalHarmonicRCart_desc:sphericalHarmonicRCart(n,m,x,y,z)=r^n sphericalHarmonicCart(n,m,x,y,z), for r=sqrt(x^2+y^2+z^2)`,
          },
        ],
      },
      {
        title: $localize`:@@EquationsInequalitiesSystems_title:Equations, inequalities and systems of equations and inequalities`,
        buttons: [
          {
            title: 'solveEquation',
            expression: 'SPACE=Q[x]; \\solve(x^2+5x+p=0);',
            moveBack: 2,
            description: $localize`:@@SolveAlgebraicEquation_desc:solving an algebraic equation`,
          },
          {
            title: 'solveLinSyst',
            expression: 'SPACE=Q[x,y];\\solve([x+y=6,3x-2y=5]);',
            moveBack: 2,
            description: $localize`:@@SolveLinearSystem_desc:system of linear algebraic equations`,
          },
          {
            title: 'solveLSystWithOtherVars',
            expression: '\\solve([a+b+c=6,3c*a-2b-7d=5],[a,b]);',
            moveBack: 9,
            description: $localize`:@@SolveLinearSystemOtherVars_desc:system of linear algebraic equations with other variables`,
          },
          {
            title: 'solveLSystInMatrixForm',
            expression: 'A=[[1,2],[4,5]]; b=[3,4];\\solve(A,b);',
            moveBack: 29,
            description: $localize`:@@SolveLinearSystemMatrixForm_desc:system of linear algebraic equations in matrix form`,
          },
          {
            title: 'solveNAE(f,g,...,h)',
            expression: 'SPACE=R64[x,y];\\solveNAE(x^2+y^2-4,y-x^2);',
            moveBack: 1,
            description: $localize`:@@SolveNonlinearAlgebraicEquations_desc:System of nonlinear algebraic equations: (f,g,...,h)`,
          },
          {
            title: 'solveTrigonometricEquation',
            expression: 'SPACE = R64[x];b = \\solveTrig(\\sin(x)=0.5);',
            description: $localize`:@@SolveTrigonometricEquation_desc:Trigonometric equation`,
          },
          {
            title: 'solveInequality',
            expression: '\\solve((x+1)^2(x-3)(x+5) > 0);',
            description: $localize`:@@SolveNonlinearAlgebraicInequality_desc:Nonlinear algebraic inequality`,
          },
          {
            title: 'solveSystemOfInequalities',
            expression: '\\solve(x^2+4x-5 > 0, x^2-2x-8 < 0);',
            description: $localize`:@@SolveSystemOfInequalities_desc:Systems of inequalities`,
          },
          {
            title: 'value',
            expression: 'SPACE=R64[x,y]; f=x^2-7y; \\value(f,[1,2]);',
            description: $localize`:@@ValueFunctionPoint_desc:value of function in the point`,
          },
        ],
      },
      {
        title: $localize`:@@DifferentialEquationsAndSystems_title:Differential equations and systems`,
        buttons: [
          {
            title: 'solveLinDE',
            expression:
              'SPACE=R64[t];\\newline  g=\\systLDE(\\d(y, t, 3)+3\\d(y, t, 2)+3\\d(y, t)+y=1);\\newline f=\\initCond(\\d(y, t, 0, 0)=0, \\d(y, t, 0, 1)=0,\\d(y, t, 0, 2)=0);\\newline h=\\solveLDE(g, f);',
            description: $localize`:@@SolveLinearDifferentialEquations_desc:Linear differential equations`,
          },
          {
            title: 'solveSystemOfLinDEs',
            expression:
              'SPACE=R64[t];\\newline g=\\systLDE(\\d(x, t)-y+z=0, -x-y+\\d(y, t)=0, -x-z+\\d(z, t)=0);\\newline f= \\initCond(\\d(x, t, 0, 0)=1, \\d(y, t, 0, 0)=2, \\d(z, t, 0, 0)=3);\\newline h= \\solveLDE(g, f);',
            description: $localize`:@@SolveSystemOfLinearDifferentialEquations_desc:Systems of linear differential equations`,
          },
        ],
      },
      {
        title: $localize`:@@ProbabilityTheory_title:Probability theory`,
        buttons: [
          {
            title: 'discreteRandomQuantity',
            expression: 'SPACE=R64[x];DRQ=[[10,20,33,22],[0.1,0.5,0.2, 0.2]];',
            description: $localize`:@@AssignmentDiscreteRandomQuantity_desc:Assignment of a discrete random quantity`,
          },
          {
            title: 'mathExpectation',
            expression: '\\mathExpectation(DRQ);',
            description: $localize`:@@MathExpectation_desc:Expectation of a discrete random variable`,
          },
          {
            title: 'dispersion',
            expression: '\\dispersion(DRQ);',
            description: $localize`:@@Dispersion_desc:Variance of a discrete random variable`,
          },
          {
            title: 'meanSquareDeviation',
            expression: '\\meanSquareDeviation(DRQ);',
            description: $localize`:@@MeanSquareDeviation_desc:Standard deviation of a discrete random variable`,
          },
          {
            title: 'addQU',
            expression: '\\addQU(DRQ1,DRQM2);',
            description: $localize`:@@AddQU_desc:Sum of the two discrete random variables DRQ1 and DRQ2`,
          },
          {
            title: 'multiplyQU',
            expression: '\\multiplyQU(DRQ1, DRQ2);',
            description: $localize`:@@MultiplyQU_desc:Product of two discrete random variables DRQ1 and DRQ2`,
          },
          {
            title: 'covariance',
            expression: '\\covariance(DRQ1, DRQ2);',
            description: $localize`:@@Covariance_desc:Covariance coefficient of two discrete random variables DRQ1 and DRQ2`,
          },
          {
            title: 'correlation',
            expression: '\\correlation(DRQ1, DRQ2);',
            description: $localize`:@@Correlation_desc:Correlation coefficient of two discrete random variables DRQ1 and DRQ2`,
          },
          {
            title: 'plotPolygonDistribution',
            expression: '\\plotPolygonDistribution(DRQ);',
            description: $localize`:@@PlotPolygonDistribution_desc:Building polygon distributions of discrete random variable DRQ`,
          },
          {
            title: 'plotDistributionFunction',
            expression: '\\plotDistributionFunction(DRQ);',
            description: $localize`:@@PlotDistributionFunction_desc:Constructing the distribution function of discrete random variable DRQ`,
          },
          {
            title: 'simplifyQU',
            expression: '\\simplifyQU(DRQ);',
            description: $localize`:@@SimplifyQU_desc:Simplify a discrete random variable`,
          },
        ],
      },
      {
        title: $localize`:@@Statistics_title:Statistics`,
        buttons: [
          {
            title: 'sample',
            expression: 'SPACE=R64[x];S=[10,20,33,22];',
            description: $localize`:@@Sample_desc:Assignment of a sample`,
          },
          {
            title: 'sampleMean',
            expression: '\\sampleMean(S);',
            description: $localize`:@@SampleMean_desc:Sample mean of a sample`,
          },
          {
            title: 'sampleDispersion',
            expression: '\\sampleDispersion(S);',
            description: $localize`:@@SampleDispersion_desc:Sample variance of a sample`,
          },
          {
            title: 'covarianceCoefficient',
            expression: '\\covarianceCoefficient(S1, S2);',
            description: $localize`:@@CovarianceCoefficient_desc:Coefficient of covariance for two samps S1 and S2`,
          },
          {
            title: 'correlationCoefficient',
            expression: '\\correlationCoefficient(S1, S2);',
            description: $localize`:@@CorrelationCoefficient_desc:Correlation coefficient for  two samps S1 and S2`,
          },
        ],
      },
      {
        title: $localize`:@@GraphProblems_title:Graph problems`,
        buttons: [
          {
            title: 'plotGraphMatrix',
            expression:
              'M=[[0,1,1,0,1,0],[1,0,0,1,1,0],[1,0,0,0,1,1],[0,1,0,0,0,0],[1,1,1,0,0,1],[0,0,1,0,1,0]]; plotGraph(M);',
            description: $localize`:@@PlotGraphMatrix_desc:Сonstruction graph with adjacency matrix M`,
          },
          {
            title: 'plotGraphAdMatrixCoord',
            expression:
              'M=[[0,1,1,0,1,0],[1,0,0,1,1,0],[1,0,0,0,1,1],[0,1,0,0,0,0],[1,1,1,0,0,1],[0,0,1,0,1,0]];\\newline P=[[3,2,4,1,3,5],[3,2,2,1,1,1]];\\newline \\plotGraph(M,P);',
            description: $localize`:@@PlotGraphAdMatrixCoord_desc:Сonstruction graph with two arguments (M,P) Where M is adjacency matrix, P is matrix of vertex coordinates`,
          },
          {
            title: 'plotCompleteGraph',
            expression: '\\plotGraph(5);',
            description: $localize`:@@PlotCompleteGraph_desc:Сonstruction complete graph with the number N of vertices`,
          },
          {
            title: 'searchLeastDistances',
            expression: '\\searchLeastDistances()',
            moveBack: 1,
            description: $localize`:@@SearchLeastDistances_desc:Search least distances`,
          },
          {
            title: 'findTheShortestPath',
            expression: '\\findTheShortestPath()',
            moveBack: 1,
            description: $localize`:@@FindTheShortestPath_desc:Find the shortest path between vertices i and j: (M,i,j), M is adjacency matrix`,
          },
        ],
      },
      {
        title: $localize`:@@IdempotentTropicalAlgebras_title:Idempotent (tropical) algebras`,
        buttons: [
          {
            title: 'R64min+',
            expression: 'SPACE = R64MinPlus[];',
            moveBack: 2,
            description: $localize`:@@R64MinPlus_desc:Tropical semifield R64MinPlus`,
          },
          {
            title: 'Rmin+',
            expression: 'SPACE = RMinPlus[];',
            moveBack: 2,
            description: $localize`:@@RMinPlus_desc:`,
          },
          {
            title: 'R64min$\\times$',
            expression: 'SPACE = R64MinMult[];',
            moveBack: 2,
            description: $localize`:@@R64MinMult_desc:`,
          },
          {
            title: 'Rmin$\\times$',
            expression: 'SPACE = RMinMult[];',
            moveBack: 2,
            description: $localize`:@@RMinMult_desc:`,
          },
          {
            title: 'R64max+',
            expression: 'SPACE = R64MaxPlus[];',
            moveBack: 2,
            description: $localize`:@@R64MaxPlus_desc:`,
          },
          {
            title: 'Rmax+',
            expression: 'SPACE = RMaxPlus[];',
            moveBack: 2,
            description: $localize`:@@RMaxPlus_desc:`,
          },
          {
            title: 'R64max$\\times$',
            expression: 'SPACE = R64MaxMult[];',
            moveBack: 2,
            description: $localize`:@@R64MaxMult_desc:`,
          },
          {
            title: 'Rmax$\\times$',
            expression: 'SPACE = RMaxMult[];',
            moveBack: 2,
            description: $localize`:@@RMaxMult_desc:`,
          },
          {
            title: 'R64min max',
            expression: 'SPACE = R64MinMax[];',
            moveBack: 2,
            description: $localize`:@@R64MinMax_desc:`,
          },
          {
            title: 'Rmin max',
            expression: 'SPACE = RMinMax[];',
            moveBack: 2,
            description: $localize`:@@RMinMax_desc:`,
          },
          {
            title: 'R64max min',
            expression: 'SPACE = R64MaxMin[];',
            moveBack: 2,
            description: $localize`:@@R64MaxMin_desc:`,
          },
          {
            title: 'Rmax min',
            expression: 'SPACE = RMaxMin[];',
            moveBack: 2,
            description: $localize`:@@RMaxMin_desc:`,
          },
          {
            title: 'Zmin+',
            expression: 'SPACE = ZMinPlus[];',
            moveBack: 2,
            description: $localize`:@@ZMinPlus_desc:`,
          },
          {
            title: 'Zmin$\\times$',
            expression: 'SPACE = ZMinMult[];',
            moveBack: 2,
            description: $localize`:@@ZMinMult_desc:`,
          },
          {
            title: 'Zmax+',
            expression: 'SPACE = ZMaxPlus[];',
            moveBack: 2,
            description: $localize`:@@ZMaxPlus_desc:`,
          },
          {
            title: 'Zmax$\\times$',
            expression: 'SPACE = ZMaxMult[];',
            moveBack: 2,
            description: $localize`:@@ZMaxMult_desc:`,
          },
          {
            title: 'Zmin max',
            expression: 'SPACE = ZMinMax[];',
            moveBack: 2,
            description: $localize`:@@ZMinMax_desc:`,
          },
          {
            title: 'Zmax min',
            expression: 'SPACE = ZMaxMin[];',
            moveBack: 2,
            description: $localize`:@@ZMaxMin_desc:`,
          },
          {
            title: 'Ax=b',
            expression:
              'SPACE = ZMinPlus[x, y]; A = [[1, 1],[2, 0]];\\newline b = [10, 7];\\newline \\solveLAETropic(A, b);',
            description: $localize`:@@SolveLAETropic_desc:Solving system of linear equations: Ax = b `,
          },
          {
            title: 'Ax ≤ b',
            expression:
              'SPACE = ZMinPlus[x, y];  A = [[1, 1],[2, 0]];\\newline b = [10, 7];\\newline \\solveLAITropic(A, b);',
            description: $localize`:@@SolveLAITropic_desc:Solving system of linear inequalities:  Ax ≤ b`,
          },
          {
            title: 'Ax+b=x',
            expression:
              'SPACE = R64MaxPlus[x, y];  A = [[0 , -2 ], [-\\infty, 0 ]];  b = [ 1 , -\\infty ];\\newline \\BellmanEquation(A, b);',
            description: $localize`:@@BellmanEquation_desc:Bellman matrix equation: Ax + b = x`,
          },
          {
            title: 'Ax+b≤x',
            expression:
              'SPACE = R64MaxPlus[x, y];  A = [[0 , -2 ], [-\\infty, 0 ]];  b = [ 1 , -\\infty ];\\newline \\BellmanInequality(A, b);',
            description: $localize`:@@BellmanInequality_desc:Bellman matrix inequality: Ax + b ≤ x`,
          },
        ],
      },
      {
        title: $localize`:@@AlgebraicManipulations_title:Algebraic manipulations`,
        buttons: [
          {
            title: 'factor',
            expression: '\\factor();',
            moveBack: 2,
            description: $localize`:@@Factor_desc:factor`,
          },
          {
            title: 'expand',
            expression: '\\expand();',
            moveBack: 2,
            description: $localize`:@@Expand_desc:expand`,
          },
        ],
      },
      {
        title: $localize`:@@TranscendentalManipulations_title:Transcendental manipulations`,
        buttons: [
          {
            title: 'Factor',
            expression: '\\Factor();',
            moveBack: 2,
            description: $localize`:@@FactorTranscendental_desc:Factor`,
          },
          {
            title: 'Expand',
            expression: '\\Expand();',
            moveBack: 2,
            description: $localize`:@@ExpandTranscendental_desc:Expand`,
          },
        ],
      },
    ],
  },
  {
    title: $localize`:@@graphicsAndTables:Graphics and tables`,
    children: [
      {
        title: $localize`:@@examples2DPlotsAndTables:Examples: 2D plots and tables`,
        buttons: [
          {
            title: 'plot',
            expression:
              '\\set2D(-5,5,-4,6); f=3\\arctg(x+1); \\plot([f,-x+5, 3x+5]);',
            description: $localize`:@@plotDescription:Plot of function of one variable: (y(x), [x1, x2])`,
          },
          {
            title: 'paramPlot',
            expression:
              '\\set2D([-20, 20, -20, 20],[1,1,18,6,3]);\n g = x\\sin(x); k = x\\cos(x);\n f = \\paramPlot([g, k], [0, 5.9 \\pi]);',
            description: $localize`:@@paramPlotDescription:Parametric plot: ([x(t), y(t)], [t1, t2])`,
          },
          {
            title: 'tablePlot',
            expression:
              '\\set2D( 0, 10,  -5, 30);\n \\tablePlot([[0, 1, 2, 3, 4, 5],[0, 1, 4, 9, 16, 25],[0, -1, -2, -3, -4, -5],[0, 4, 8, 12, 16, 20]]);',
            description: $localize`:@@tablePlotDescription:Plot of the table: (Table) or ([[x1,.., xn],[y1,..,yn]])`,
          },
          {
            title: 'showPlots',
            expression:
              '\\set2D(-5, 5, -5, 5);\n f1 = \\plot(\\tg(x));\n f2 = \\tablePlot([[0, 1, 4, 9, 16, 25], [0, 1, 2, 3, 4, 5]]);\n f3 = \\paramPlot([\\sin(x), \\cos(x)], [-10, 10]);\n f4=\\tablePlot([[0, 1, 4, 9, 16, 25], [0, -1, -2, -3, -4, -5]]);\n \\showPlots([f1, f2, f3, f4]);',
            description: $localize`:@@showPlotsDescription:Show several plots at single image: ([G1,.., Gn])`,
          },
          {
            title: 'approximation',
            expression:
              ' SPACE=R64[x];\\set2D(0, 5, -5, 10);\n A=[[0, 1, 2, 3,  4, 5],[3, 0, 4, 10, 5, 10]];\n  t=\\table(A);\n p=\\approximation(t,4);\n P=\\plot(p );\n T=\\tablePlot(t);\\showPlots([P,T]);\\print(p);',
            description: $localize`:@@approximationDescription:Approximation of Table or two vectors, X and Y, with polynomial of given degree`,
          },
          {
            title: 'table',
            expression:
              '\\set2D(-1,5,-10,10);\n A=[[0, 1, 2, 3, 4, 5],[3, 0, 4, 10, 5, 10]];\n tab=\\table(A); \\tablePlot(tab); ',
            description: $localize`:@@tableDescription:Create a Table from matrix or other Table, axes signatures: ['x', 'y',..] and borders: [x1, x2, y1, y2]`,
          },
        ],
      },
      {
        title: $localize`:@@2DPlotsAndTables:2D plots and tables`,
        buttons: [
          {
            title: 'tableFromFile',
            expression: "=\\tableFromFile('');",
            moveBack: 3,
            description: $localize`:@@tableFromFileDescription:Create a Table object from an uploaded file`,
          },
          {
            title: 'table',
            expression: '=\\table();',
            moveBack: 2,
            description: $localize`:@@tableButtonDescription:Create a Table from matrix or other Table, axes signatures: ['x', 'y',..] and borders: [x1, x2, y1, y2]`,
          },
        ],
      },
      {
        title: $localize`:@@examples3DPlots:Examples: 3D plots`,
        buttons: [
          {
            title: 'plot3d',
            expression:
              '\\clean(); SPACE = R64[x, y, z];f = x^2 / 20 + y^2 / 20;\n pl=\\plot3d([f], [-20, 20, -20, 20]);',
            description: $localize`:@@plot3dDescription:Plot of 3D graph of explicit function`,
          },
          {
            title: 'implicitPlot3d_1',
            expression:
              '\\clean(); SPACE = R64[x, y, z];f = -x^2+2y^2+3z^2-25; iPl=\\implicitPlot3d( f, -10, 10, -10, 10, -10, 10);',
            description: $localize`:@@implicitPlot3d_1Description:Plot of -x^2+2y^2+3z^2-25=0`,
          },
          {
            title: 'implicitPlot3d_2',
            expression:
              '\\clean(); SPACE = R64[x, y, z];f = (x^2+y^2+z^2)^2-80xyz; iPl=\\implicitPlot3d( f, -10, 10, -10, 10, -10, 10);',
            description: $localize`:@@implicitPlot3d_2Description:Plot of (x^2+y^2+z^2)^2-80xyz=0`,
          },
          {
            title: 'explicitPlot3d',
            expression:
              '\\clean(); SPACE = R64[x, y, z];f = (x^2+y^2)/20; ePl=\\explicitPlot3d( f, -10, 10, -10, 10, -10, 10, 40);',
            description: $localize`:@@explicitPlot3dDescription:Plot of z=(x^2+y^2)/20`,
          },
          {
            title: 'showPlots3D',
            expression:
              '\\clean(); SPACE = R64[x, y, z]; \\set3D(-5,5,-5,5,-10,10,40); f = -x^2+2y^2+3z^2-25; g = (x^2+y^2)/20; h=0; ePl=\\showPlots3D(\\implicitPlot3d(f), \\explicitPlot3d(g));',
            description: $localize`:@@showPlots3DDescription:Show multiple 3D plots in a single image`,
          },
        ],
      },
      {
        title: $localize`:@@examplesParametric3DPlots:Examples: Parametric 3D plots`,
        buttons: [
          {
            title: 'Torus',
            expression:
              '\\clean(); SPACE = R64[u, v]; X=\\cos(u)*(3+\\cos(v)); Y=\\sin(u)*(3+\\cos(v)); Z=\\sin(v);pPl=\\parametricPlot3d(X, Y, Z, 0, 7, 0, 7, 64);',
            description: $localize`:@@torusDescription:Parametric plot 3D: Torus`,
          },
          {
            title: 'Spiral',
            expression:
              '\\clean(); SPACE = R64[u, v]; X=\\cos(u)*(\\cos(v)+2); Y=\\sin(u) * (\\cos(v)+2); Z=\\sin(v)+u/2+1; pPl=\\parametricPlot3d(X,Y,Z, -6.3, 6.3, -3.15, 3.15, 64);',
            description: $localize`:@@spiralDescription:Parametric plot 3D: Spiral`,
          },
          {
            title: "Dini's surface",
            expression:
              '\\clean(); SPACE = R64[u, v]; X = \\cos(u) * \\sin(v) * 2.5; Y = \\sin(u) * \\sin(v) * 2.5; Z = \\cos(v) + \\ln(\\tg(v / 2)) + u / 6; pPl=\\parametricPlot3d(X, Y, Z, 0, 12.56, 0.001, 2, 64);',
            description: $localize`:@@dinisSurfaceDescription:Parametric plot 3D: Dini's surface`,
          },
        ],
      },
      {
        title: $localize`:@@examplesPlanimetria:Examples: Planimetria`,
        buttons: [
          {
            title: 'Point',
            expression:
              "\\set2D(-10, 10, -10, 10); p = \\paintElement('a = Point(2, 2).display(%A%);');",
            description: $localize`:@@pointDescription:Draw an A point`,
          },
          {
            title: 'Line',
            expression:
              "\\set2D(-10, 10, -10, 10); p = \\paintElement('l2 = Line(Point(2, 2), Point(4, 4)).display(%L%);');",
            description: $localize`:@@lineDescription:Draw a line through two points`,
          },
          {
            title: 'Ray',
            expression:
              "\\set2D(-10, 10, -10, 10); p = \\paintElement('p1 = Point(3,3).display(%P1%); p2 = Point(4, 2).display(%P2%); ray = Ray(p1, p2).display(%Ray%)');",
            description: $localize`:@@rayDescription:A ray that intersects two points`,
          },
          {
            title: 'Pentagon',
            expression:
              "\\set2D(-10, 10, -10, 10); p = \\paintElement('center = Point(0,0).display(%Center%); octagon = RegularPentagon(5, center).display(%%);');",
            description: $localize`:@@pentagonDescription:Regular pentagon by side and center`,
          },
          {
            title: 'Hexagon',
            expression:
              "\\set2D(-10, 10, -10, 10); p = \\paintElement('center = Point(0, 0).display(%Center%); hexagon = RegularHexagon(5, center).display(%%);');",
            description: $localize`:@@hexagonDescription:Regular hexagon by side and center`,
          },
          {
            title: 'Octagon',
            expression:
              "\\set2D(-10, 10, -10, 10); p = \\paintElement('center = Point(0, 0).display(%Center%); octagon = RegularOctagon(5, center).display(%%);');",
            description: $localize`:@@octagonDescription:Regular octagon by side and center`,
          },
          {
            title: 'Polygon',
            expression:
              "\\set2D(-10, 10, -10, 10); p = \\paintElement('polygon = RegularPolygon(15).display(%%)');",
            description: $localize`:@@polygonDescription:Regular polygon with N points`,
          },
          {
            title: 'Polygon With Side Length',
            expression:
              "\\set2D(-10, 10, -10, 10); p = \\paintElement('polygon = RegularPolygon(15, 1.0).display(%%)');",
            description: $localize`:@@polygonWithSideLengthDescription:Regular polygon with N points and side length`,
          },
          {
            title: 'Polygon With Side Length And Center',
            expression:
              "\\set2D(-10, 10, -10, 10); p = \\paintElement('center = Point(1, 1).display(%%); polygon = RegularPolygon(7, 2.0, center).display(%%);');",
            description: $localize`:@@polygonWithSideLengthAndCenterDescription:Regular polygon with N points, side length and center`,
          },
          {
            title: 'Circle',
            expression:
              "\\set2D([0, 5, 0, 5], [1,1,18,6,3]); p = \\paintElement('c1 = Circle(5.0).display(%%);');",
            description: $localize`:@@circleDescription:Draw a circle with a given radius`,
          },
          {
            title: 'Circle With Center',
            expression:
              "\\set2D([-10, 10, -10, 10], [%ES%]); p = \\paintElement('c = Circle(2.0, Point(2.0, 3.0)).display(%%);');",
            description: $localize`:@@circleWithCenterDescription:Circle with center in a given point`,
          },
          {
            title: 'Circum circle',
            expression:
              "\\set2D([-10, 10, -10, 10], [%ES%]); p = \\paintElement('cc = circumcircle(Triangle(Point(5.0,1.0),Point(0.0,4.0),Point(0.0,0.0))).display(%%);');",
            description: $localize`:@@circumCircleDescription:Circle that circumscribes a given triangle`,
          },
          {
            title: 'Ellipse',
            expression:
              "\\set2D([-10, 10, -10, 10], [%ES%]); p = \\paintElement('e = Ellipse(5.0,3.0).display(%%);');",
            description: $localize`:@@ellipseDescription:Draw an ellipse`,
          },
          {
            title: 'Ellipse With Center',
            expression:
              "\\set2D([-10, 10, -10, 10], [%ES%]); p = \\paintElement('e = Ellipse(5.0,3.0, Point(1.0, 4.0)).display(%%);');",
            description: $localize`:@@ellipseWithCenterDescription:Ellipse with center in a given point`,
          },
        ],
      },
    ],
  },
  {
    title: $localize`:@@cluster:Cluster`,
    children: [
      {
        title: $localize`:@@functions:Functions`,
        buttons: [
          {
            title: 'getStatus',
            expression: '\\getStatus();',
            moveBack: 2,
            description: $localize`:@@getStatusDescription:Returns status of task with given taskId`,
          },
          {
            title: 'getCalcResult',
            expression: '\\getCalcResult();',
            moveBack: 2,
            description: $localize`:@@getCalcResultDescription:Returns result of successfully completed task with given taskId`,
          },
          {
            title: 'matrixMult:1x8',
            expression: '\\matMultPar1x8(A, B);',
            moveBack: 5,
            description: $localize`:@@matrixMult1x8Description:Queues new task for matrix multiplication using 1x8 algorithm`,
          },
          {
            title: 'Tropical: Ax=x',
            expression:
              'SPACE = ZMinPlus[x, y]; A = [[1, 1],[2, 0]];\\newline \\BellmanEquationPar(A);',
            description: $localize`:@@tropicalAxEqXDescription:Bellman matrix equation: Ax + b = x`,
          },
          {
            title: 'Tropical: Ax ≤ x',
            expression:
              'SPACE = ZMinPlus[x, y];  A = [[1, 1],[2, 0]]; \\newline \\BellmanInequalityPar(A);',
            description: $localize`:@@tropicalAxLeXDescription:Bellman matrix inequality: Ax + b ≤ x`,
          },
          {
            title: 'Tropical: Ax+b=x',
            expression:
              'SPACE = R64MaxPlus[x, y];  A = [[0, -2], [-\\infty, 0]];  b = [1, -\\infty];\\newline \\BellmanEquationPar(A, b);',
            description: $localize`:@@tropicalAxbEqXDescription:Bellman matrix equation: Ax + b = x`,
          },
          {
            title: 'Tropical: Ax+b≤x',
            expression:
              'SPACE = R64MaxPlus[x, y];  A = [[0, -2], [-\\infty, 0]];  b = [1, -\\infty];\\newline \\BellmanInequalityPar(A, b);',
            description: $localize`:@@tropicalAxbLeXDescription:Bellman matrix inequality: Ax + b ≤ x`,
          },
        ],
      },
      {
        title: $localize`:@@constants:Constants`,
        buttons: [
          {
            title: 'TOTALNODES',
            expression: '\\TOTALNODES = ;',
            moveBack: 1,
            description: $localize`:@@totalNodesDescription:Total number of nodes which provides for the computation`,
          },
          {
            title: 'PROCPERNODE',
            expression: '\\PROCPERNODE = ;',
            moveBack: 1,
            description: $localize`:@@procPerPageDescription:Number of processors (cores) on a single node`,
          },
          {
            title: 'CLUSTERTIME',
            expression: '\\CLUSTERTIME = ;',
            moveBack: 1,
            description: $localize`:@@clusterTimeDescription:Maximum time (in minutes) execution of the program, after which the program is forced to end`,
          },
          {
            title: 'MAXCLUSTERMEMORY',
            expression: '\\MAXCLUSTERMEMORY = ;',
            moveBack: 1,
            description: $localize`:@@maxClusterMemoryDescription:Maximum memory for java (-Xmx option)`,
          },
        ],
      },
    ],
  },
];
