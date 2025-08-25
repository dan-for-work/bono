
// Надпись WIVO состоит из примитивных фигур:
// W - 4 параллелограма
// I - прямоугольник
// V - 2 параллелограма
// O - 2 эллипса
// За основу взят пример с https://tympanus.net/codrops/2024/06/12/shape-lens-blur-effect-with-sdfs-and-webgl/
// Формулы фигур - https://iquilezles.org/articles/distfunctions2d/
// Затем все подогнано по смещению и размерам
export const fragmentShader = `
    uniform vec2 u_resolution;
    uniform vec2 u_mouse;
    uniform float u_time;

    // прямоугольник
    float sdBox(in vec2 p, in vec2 b) 
    {
        vec2 q = abs(p) - b;
        return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
    }

    // параллелограм
    float sdParallelogram(in vec2 p, float wi, float he, float sk)
    {
        vec2 e = vec2(sk, he);
        p = (p.y < 0.0) ? -p : p;
        vec2 w = p - e; 
        w.x -= clamp(w.x, -wi, wi);
        vec2 d = vec2(dot(w, w), -w.y);
        float s = p.x * e.y - p.y * e.x;
        p = (s < 0.0) ? -p : p;
        vec2 v = p - vec2(wi, 0); 
        v -= e * clamp(dot(v, e) / dot(e, e), -1.0, 1.0);
        d = min(d, vec2(dot(v, v), wi * he - abs(s)));
        return sqrt(d.x) * sign(-d.y);
    }
    
    // эллипс
    float sdEllipse( in vec2 p, in vec2 ab )
    {
        p = abs(p); if( p.x > p.y ) {p=p.yx;ab=ab.yx;}
        float l = ab.y*ab.y - ab.x*ab.x;
        float m = ab.x*p.x/l;      float m2 = m*m; 
        float n = ab.y*p.y/l;      float n2 = n*n; 
        float c = (m2+n2-1.0)/3.0; float c3 = c*c*c;
        float q = c3 + m2*n2*2.0;
        float d = c3 + m2*n2;
        float g = m + m*n2;
        float co;
        if( d<0.0 )
        {
            float h = acos(q/c3)/3.0;
            float s = cos(h);
            float t = sin(h)*sqrt(3.0);
            float rx = sqrt( -c*(s + t + 2.0) + m2 );
            float ry = sqrt( -c*(s - t + 2.0) + m2 );
            co = (ry+sign(l)*rx+abs(g)/(rx*ry)- m)/2.0;
        }
        else
        {
            float h = 2.0*m*n*sqrt( d );
            float s = sign(q+h)*pow(abs(q+h), 1.0/3.0);
            float u = sign(q-h)*pow(abs(q-h), 1.0/3.0);
            float rx = -s - u - c*4.0 + 2.0*m2;
            float ry = (s - u)*sqrt(3.0);
            float rm = sqrt( rx*rx + ry*ry );
            co = (ry/sqrt(rm-rx)+2.0*g/rm-m)/2.0;
        }
        vec2 r = ab * vec2(co, sqrt(1.0-co*co));
        return length(r-p) * sign(p.y-r.y);
    }

    // круг для мышки
    float sdCircle(in vec2 st, in vec2 center) {
        return length(st - center) * 2.0;
    }

    // обводка
    float stroke(float x, float size, float w, float edge) {
        float d = smoothstep(size - edge, size + edge, x + w * 0.5) - smoothstep(size - edge, size + edge, x - w * 0.5);
        return clamp(d, 0.0, 1.0);
    }

    // заполнение
    float fill(float x, float size, float edge) {
        return 1.0 - smoothstep(size - edge, size + edge, x);
    }

    void main() {
        vec2 fragCoord = gl_FragCoord.xy;

        // нормализованные координаты [ -1 .. 1 ]
        vec2 st = (2.0 * fragCoord - u_resolution.xy) / u_resolution.y * 1.4;

        // --- БУКВА W ---
        float dW1 = min(
            sdParallelogram(st + vec2(1.15,0.0), 0.15, 0.5,  0.15),
            sdParallelogram(st + vec2(1.45,0.0), 0.15, 0.5, -0.15)
        );
        float dW2 = min(
            sdParallelogram(st + vec2(0.55,0.0), 0.15, 0.5,  0.15),
            sdParallelogram(st + vec2(0.85,0.0), 0.15, 0.5, -0.15)
        );
        float dW = min(dW1, dW2);

        // --- БУКВА I ---
        float dI = sdBox(st + vec2(0.0,0.0), vec2(0.15,0.5));

        // --- БУКВА V ---
        float dV = min(
            sdParallelogram(st + vec2(-0.85,0.0), 0.15, 0.5,  0.15),
            sdParallelogram(st + vec2(-0.55,0.0), 0.15, 0.5, -0.15)
        );

        // --- БУКВА O ---
        float outer = sdEllipse(st + vec2(-1.6, 0.0), vec2(0.45,0.5));
        float inner = sdEllipse(st + vec2(-1.6, 0.0), vec2(0.25,0.3));
        float dO = max(outer, -inner);

        // --- WIVO ---
        float sdf = min(min(dW, dI), min(dV, dO));

        // --- Мышь ---
        vec2 posMouse = (2.0 * u_mouse - u_resolution.xy) / u_resolution.xy / 0.25;

        // круг-прожектор
        float sdfCircle = fill(
            sdCircle(st, posMouse),
            1.0,
            1.0
        );

        // заливка букв внутри круга
        sdf = fill(sdf, 0.0, sdfCircle) * 4.0;

        vec3 color = vec3(1.0); // цвет букв
        float alpha = sdf;       // прозрачность фона
        gl_FragColor = vec4(color, alpha);
    }
`;