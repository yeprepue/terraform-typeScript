# Explicación del Proyecto CDKTF - Terraform con TypeScript

## 📋 Resumen del Proyecto

Este es un proyecto de **CDKTF (Cloud Development Kit for Terraform)** que utiliza TypeScript para definir infraestructura como código. CDKTF permite escribir configuraciones de Terraform usando lenguajes de programación como TypeScript, Python, Java, C# o Go, en lugar del HCL (HashiCorp Configuration Language) nativo.

---

## 🏗️ Estructura del Proyecto

```
terraform-typeScript/
├── main.ts              # Archivo principal con la definición de infraestructura
├── cdktf.json           # Configuración del proyecto CDKTF
├── package.json         # Dependencias y scripts de Node.js
├── tsconfig.json        # Configuración de TypeScript
├── jest.config.js       # Configuración de pruebas unitarias
├── __tests__/           # Directorio de pruebas
│   └── main-test.ts
├── cdktf.out/           # Salida generada (Terraform JSON)
│   ├── manifest.json
│   └── stacks/
└── setup.js             # Script de configuración
```

---

## 📝 Explicación de `main.ts` (Línea por Línea)

### **Líneas 1-4: Importaciones**
```typescript
import { Construct } from "constructs";
import { App, TerraformStack } from "cdktf";
import { AwsProvider } from "@cdktf/provider-aws/lib/provider";
import { S3Bucket } from "@cdktf/provider-aws/lib/s3-bucket";
```

**¿Qué hace?**
- **`Construct`**: Clase base de la biblioteca `constructs` que permite crear componentes reutilizables
- **`App`**: Representa la aplicación CDKTF completa
- **`TerraformStack`**: Representa un stack de Terraform (equivalente a un workspace)
- **`AwsProvider`**: Proveedor de AWS para interactuar con servicios de Amazon
- **`S3Bucket`**: Recurso para crear buckets de S3 en AWS

---

### **Líneas 6-23: Definición del Stack**
```typescript
class MyStack extends TerraformStack {
  constructor(scope: Construct, id: string) {
    super(scope, id);

    // Configurar AWS
    new AwsProvider(this, "aws", {
      region: "us-east-1"
    });

    // Crear un bucket S3 simple
    new S3Bucket(this, "my-first-bucket", {
      bucket: `mi-bucket-de-prueba-${Math.floor(Math.random() * 10000)}`,
      tags: {
        Name: "mi-primer-bucket",
        Environment: "dev"
      }
    });
  }
}
```

**¿Qué hace?**
- Crea una clase `MyStack` que extiende `TerraformStack`
- **AwsProvider**: Configura el proveedor de AWS en la región `us-east-1`
- **S3Bucket**: Crea un bucket S3 con:
  - Nombre dinámico usando un número aleatorio (para evitar conflictos)
  - Tags para identificar el recurso

---

### **Líneas 26-28: Punto de Entrada**
```typescript
const app = new App();
new MyStack(app, "learn-cdktf");
app.synth();
```

**¿Qué hace?**
- Crea una instancia de la aplicación CDKTF
- Instancia el stack con el nombre `learn-cdktf`
- **`app.synth()`**: Sintetiza el código TypeScript a JSON de Terraform (genera archivos en `cdktf.out/`)

---

## ⚙️ Archivos de Configuración

### **cdktf.json**
```json
{
  "language": "typescript",
  "app": "npx ts-node main.ts",
  "projectId": "7e12dc7c-c50b-40ec-8e65-81be2dee33df",
  "sendCrashReports": "true",
  "terraformProviders": [],
  "terraformModules": [],
  "context": {}
}
```

**Puntos importantes:**
- **`language`**: Especifica TypeScript como lenguaje
- **`app`**: Comando para ejecutar la aplicación
- **`projectId`**: Identificador único del proyecto
- **`terraformProviders`**: Lista vacía (los providers se importan directamente en el código)

---

### **package.json**
**Scripts disponibles:**
- `npm run get`: Genera bindings de providers
- `npm run build`: Compila TypeScript
- `npm run synth`: Genera JSON de Terraform
- `npm run test`: Ejecuta pruebas unitarias

**Dependencias principales:**
- `@cdktf/provider-aws`: Provider de AWS para CDKTF
- `cdktf`: Biblioteca principal de CDKTF
- `constructs`: Biblioteca de constructs

---

### **tsconfig.json**
Configuración de TypeScript con reglas estrictas:
- **`strict: true`**: Habilita todas las verificaciones estrictas
- **`noImplicitAny`**: Prohíbe tipos `any` implícitos
- **`strictNullChecks`**: Verifica nulos de forma estricta
- **`target: ES2018`**: Compila a ES2018

---

## 🔄 Flujo de Trabajo

```
┌─────────────────┐
│   main.ts       │  ← Escribes código TypeScript
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   cdktf synth   │  ← Sintetiza a JSON de Terraform
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   cdktf.out/    │  ← Genera archivos JSON
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ terraform apply │  ← Aplica la infraestructura
└─────────────────┘
```

---

## 🚀 Comandos Básicos

```bash
# Instalar dependencias
npm install

# Generar bindings de providers (si agregas nuevos)
npm run get

# Compilar TypeScript
npm run build

# Generar JSON de Terraform
npm run synth

# Desplegar infraestructura
cdktf deploy

# Destruir infraestructura
cdktf destroy

# Ejecutar pruebas
npm test
```

---

## ✅ Ventajas de CDKTF vs HCL

| Característica | CDKTF | HCL |
|----------------|-------|-----|
| **Lenguaje** | TypeScript, Python, Java, C#, Go | HCL |
| **Tipado** | Fuertemente tipado | Débilmente tipado |
| **Reutilización** | Clases, funciones, módulos | Módulos limitados |
| **Testing** | Pruebas unitarias nativas | No nativo |
| **IDE Support** | Autocompletado completo | Limitado |
| **Lógica** | Programación completa | Expresiones limitadas |

---

## 📚 Recursos Adicionales

- [Documentación oficial de CDKTF](https://developer.hashicorp.com/terraform/cdktf)
- [Referencia de AWS Provider](https://registry.terraform.io/providers/hashicorp/aws/latest/docs)
- [Ejemplos de CDKTF](https://github.com/hashicorp/terraform-cdk/tree/main/examples)
